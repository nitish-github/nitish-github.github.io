import express from 'express'
import cors from 'cors'
import Database from 'better-sqlite3'
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))
const dataDir = path.join(__dirname, 'data')
const sqlDir = path.resolve(__dirname, '..', 'database')
const queryDir = path.join(sqlDir, 'queries')
const queryCache = new Map()
const databasePath = process.env.SQLITE_DB_PATH
  ? path.resolve(process.env.SQLITE_DB_PATH)
  : path.join(dataDir, 'articles.db')
fs.mkdirSync(path.dirname(databasePath), { recursive: true })

const readQuery = (name) => {
  if (!queryCache.has(name)) {
    queryCache.set(name, fs.readFileSync(path.join(queryDir, name), 'utf8'))
  }
  return queryCache.get(name)
}
const app = express()
const port = Number(process.env.PORT || 3001)

const db = new Database(databasePath)
db.exec(fs.readFileSync(path.join(sqlDir, 'schema.sql'), 'utf8'))

const articleColumns = db.prepare(readQuery('pragma_articles_table_info.sql')).all()
if (!articleColumns.some((column) => column.name === 'owner_id')) {
  db.exec(fs.readFileSync(path.join(sqlDir, 'migrations', 'add_articles_owner_id.sql'), 'utf8'))
}

const hashPassword = (password) => crypto.scryptSync(password, 'article-app-password-salt', 64).toString('hex')
const demoUser = db.prepare(readQuery('seed_find_demo_user.sql')).get('demo@example.com')
if (!demoUser) {
  db.prepare(readQuery('seed_create_demo_user.sql')).run(
    'user-demo',
    'demo@example.com',
    hashPassword('password123'),
    new Date().toISOString(),
  )
}

const columns = db.prepare(readQuery('pragma_articles_table_info.sql')).all()
if (columns.some((column) => column.name === 'category') && !columns.some((column) => column.name === 'category_id')) {
  db.exec(fs.readFileSync(path.join(sqlDir, 'migrations', 'migrate_category_to_category_id.sql'), 'utf8'))
}

app.use(cors())
app.use(express.json())

const getAuthenticatedUser = (req) => {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, '')
  if (!token) return null

  const session = db.prepare(readQuery('auth_find_active_session.sql')).get(token)
  if (!session || new Date(session.expiresAt) <= new Date()) {
    if (session) db.prepare(readQuery('auth_delete_session.sql')).run(token)
    return null
  }

  return { id: session.id, email: session.email, token: session.token }
}

const requireUser = (req, res, next) => {
  const user = getAuthenticatedUser(req)
  if (!user) {
    res.status(401).json({ error: 'Login required' })
    return
  }
  req.user = user
  next()
}

const buildSlugFromTitleAndId = (title, id) => {
  const normalizedTitle = (title || 'untitled').toLowerCase().replace(/[^a-z0-9]+/g, '-')
  const normalizedId = String(id || Date.now())
  return `${normalizedTitle}-${normalizedId}`.replace(/^-+|-+$/g, '')
}

const normalizeArticle = (row) => ({
  id: row.id,
  title: row.title,
  slug: row.slug,
  category_id: JSON.parse(row.category_id),
  tags: JSON.parse(row.tags),
  summary: row.summary,
  references: JSON.parse(row.references),
  createdAt: row.createdAt,
  updatedAt: row.updatedAt,
  contentBlocks: JSON.parse(row.contentBlocks),
})

app.get('/health', (_, res) => {
  res.json({ status: 'ok' })
})

app.post('/api/auth/login', (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase()
  const password = String(req.body.password || '')
  const user = db.prepare(readQuery('auth_find_user_by_email.sql')).get(email)

  if (!user || !crypto.timingSafeEqual(Buffer.from(user.password_hash, 'hex'), Buffer.from(hashPassword(password), 'hex'))) {
    res.status(401).json({ error: 'Invalid email or password' })
    return
  }

  const token = crypto.randomBytes(32).toString('hex')
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString()
  db.prepare(readQuery('auth_create_session.sql')).run(token, user.id, expiresAt)
  const preference = db.prepare(readQuery('preferences_get_theme.sql')).get(user.id)
  res.json({ user: { id: user.id, email: user.email }, token, preferences: { theme: preference?.theme || 'light' } })
})

app.get('/api/auth/me', requireUser, (req, res) => {
  const preference = db.prepare(readQuery('preferences_get_theme.sql')).get(req.user.id)
  res.json({ user: { id: req.user.id, email: req.user.email }, preferences: { theme: preference?.theme || 'light' } })
})

app.post('/api/auth/logout', requireUser, (req, res) => {
  db.prepare(readQuery('auth_delete_session.sql')).run(req.user.token)
  res.json({ success: true })
})

app.put('/api/auth/preferences', requireUser, (req, res) => {
  const theme = req.body.theme === 'dark' ? 'dark' : 'light'
  db.prepare(readQuery('preferences_upsert.sql')).run(req.user.id, theme)
  res.json({ theme })
})

app.get('/api/categories', (_, res) => {
  const rows = db.prepare(readQuery('articles_list_categories.sql')).all()
  const categories = [...new Set(rows.flatMap((row) => JSON.parse(row.category_id)))].sort()
  res.json({ categories })
})

app.get('/api/articles', (_, res) => {
  const rows = db.prepare(readQuery('articles_list_all.sql')).all()
  res.json({ articles: rows.map(normalizeArticle) })
})

app.get('/api/my/articles', requireUser, (req, res) => {
  const rows = db.prepare(readQuery('articles_list_by_owner.sql')).all(req.user.id)
  res.json({ articles: rows.map(normalizeArticle) })
})

app.get('/api/articles/:category', (req, res) => {
  const rows = db
    .prepare(readQuery('articles_list_by_category.sql'))
    .all(req.params.category)
  res.json({ articles: rows.map(normalizeArticle) })
})

app.get('/api/articles/:category/:slug', (req, res) => {
  const row = db
    .prepare(readQuery('articles_get_by_category_and_slug.sql'))
    .get(req.params.category, req.params.slug)

  if (!row) {
    res.status(404).json({ error: 'Article not found' })
    return
  }

  res.json(normalizeArticle(row))
})

app.post('/api/articles', requireUser, (req, res) => {
  const payload = req.body
  const articleId = payload.id || `${Date.now()}`
  const article = {
    id: articleId,
    owner_id: req.user.id,
    title: payload.title || 'Untitled article',
    slug: buildSlugFromTitleAndId(payload.title || 'Untitled article', articleId),
    category_id: JSON.stringify(payload.category_id || []),
    tags: JSON.stringify(payload.tags || []),
    summary: payload.summary || '',
    references: JSON.stringify(payload.references || []),
    createdAt: payload.createdAt || new Date().toISOString(),
    updatedAt: payload.updatedAt || new Date().toISOString(),
    contentBlocks: JSON.stringify(payload.contentBlocks || []),
  }

  const existing = db.prepare(readQuery('articles_get_by_id.sql')).get(article.id)

  if (existing && existing.owner_id !== req.user.id) {
    res.status(403).json({ error: 'Article belongs to another user' })
    return
  }

  if (existing) {
    db.prepare(readQuery('articles_update_owned.sql')).run(
      article.title,
      article.slug,
      article.category_id,
      article.tags,
      article.summary,
      article.references,
      article.updatedAt,
      article.contentBlocks,
      req.user.id,
      article.id,
      req.user.id,
    )
  } else {
    db.prepare(readQuery('articles_insert.sql')).run(
      article.id,
      req.user.id,
      article.title,
      article.slug,
      article.category_id,
      article.tags,
      article.summary,
      article.references,
      article.createdAt,
      article.updatedAt,
      article.contentBlocks,
    )
  }

  res.status(201).json(normalizeArticle(article))
})

app.put('/api/articles/:id', requireUser, (req, res) => {
  const articleId = req.params.id
  const payload = req.body
  const article = {
    id: articleId,
    owner_id: req.user.id,
    title: payload.title || 'Untitled article',
    slug: buildSlugFromTitleAndId(payload.title || 'Untitled article', articleId),
    category_id: JSON.stringify(payload.category_id || []),
    tags: JSON.stringify(payload.tags || []),
    summary: payload.summary || '',
    references: JSON.stringify(payload.references || []),
    createdAt: payload.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    contentBlocks: JSON.stringify(payload.contentBlocks || []),
  }

  const existing = db.prepare(readQuery('articles_get_owned_id.sql')).get(article.id, req.user.id)

  if (!existing) {
    res.status(404).json({ error: 'Article not found' })
    return
  }

  db.prepare(readQuery('articles_update.sql')).run(
    article.title,
    article.slug,
    article.category_id,
    article.tags,
    article.summary,
    article.references,
    article.updatedAt,
    article.contentBlocks,
    article.id,
    req.user.id,
  )

  res.json(normalizeArticle(article))
})

app.delete('/api/articles/:id', requireUser, (req, res) => {
  const articleId = req.params.id
  const existing = db.prepare(readQuery('articles_get_owned_id.sql')).get(articleId, req.user.id)

  if (!existing) {
    res.status(404).json({ error: 'Article not found' })
    return
  }

  db.prepare(readQuery('articles_delete_owned.sql')).run(articleId, req.user.id)
  res.json({ success: true, id: articleId })
})

app.listen(port, () => {
  console.log(`Article API listening on http://localhost:${port}`)
})
