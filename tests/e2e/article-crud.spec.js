import { expect, test } from '@playwright/test'
import { editorTypes } from './article-crud.data'

const fillEditorContent = async (page, editorType, content) => {
  if (editorType === 'custom') {
    await page.getByPlaceholder('Start writing here...').fill(content)
    return
  }

  if (editorType === 'markdown') {
    await page.locator('.CodeMirror').click()
    await page.keyboard.insertText(content)
    return
  }

  const editor = editorType === 'tiptap'
    ? page.locator('.ProseMirror')
    : page.locator('[contenteditable="true"]')
  await editor.fill(content)
}

const runArticleCrud = async (page, request, editorType, label) => {
  const uniqueId = Date.now().toString()
  const category = `playwright-${uniqueId}`
  const originalTitle = `Playwright CRUD ${uniqueId}`
  const updatedTitle = `Updated Playwright CRUD ${uniqueId}`
  const updatedSummary = `Updated summary ${uniqueId}`
  const editorContent = `Content from the ${label} editor ${uniqueId}`

  await page.goto('/')
  await page.getByRole('button', { name: 'Open account menu' }).click()
  await page.getByRole('menuitem', { name: 'Log in' }).click()

  const loginDialog = page.getByRole('dialog')
  await loginDialog.getByLabel('Email').fill('demo@example.com')
  await loginDialog.getByLabel('Password').fill('password123')
  const loginResponse = page.waitForResponse((response) =>
    response.url().endsWith('/api/auth/login') && response.request().method() === 'POST',
  )
  await loginDialog.getByRole('button', { name: 'Sign in' }).click()
  expect((await loginResponse).ok()).toBeTruthy()

  await page.getByRole('button', { name: 'New article' }).click()
  await page.getByLabel('Editor').click()
  await page.getByRole('option', { name: label }).click()
  await page.getByLabel('Category ID').fill(category)
  await page.getByLabel('Title').fill(originalTitle)
  await page.getByLabel('Summary').fill('Initial summary')
  await fillEditorContent(page, editorType, editorContent)

  const createResponse = page.waitForResponse((response) =>
    response.url().endsWith('/api/articles') && response.request().method() === 'POST',
  )
  await page.getByRole('button', { name: 'Create article' }).click()
  const createdResponse = await createResponse
  expect(createdResponse.status()).toBe(201)
  const createdArticle = await createdResponse.json()
  expect(createdArticle.title).toBe(originalTitle)
  expect(createdArticle.contentBlocks[0].contents[0].editorType).toBe(editorType)
  expect(JSON.stringify(createdArticle.contentBlocks)).toContain(editorContent)
  await expect(page.getByText('Article created.')).toBeVisible()

  const token = await page.evaluate(() => localStorage.getItem('article-app-session'))
  expect(token).toBeTruthy()

  const getMyArticles = () => request.get('http://127.0.0.1:3001/api/my/articles', {
    headers: { Authorization: `Bearer ${token}` },
  })
  const readResponse = await getMyArticles()
  expect(readResponse.ok()).toBeTruthy()
  expect((await readResponse.json()).articles).toContainEqual(
    expect.objectContaining({ id: createdArticle.id, title: originalTitle }),
  )

  await page.goto(`/#/my-articles/${category}/${createdArticle.slug}`)
  await expect(page.getByRole('heading', { name: originalTitle })).toBeVisible()
  await expect(page.getByText(editorContent, { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Edit article' }).click()
  await expect(page.getByRole('heading', { name: 'Edit article' })).toBeVisible()
  await page.getByLabel('Title').fill(updatedTitle)
  await page.getByLabel('Summary').fill(updatedSummary)

  const updateResponse = page.waitForResponse((response) =>
    response.url().endsWith('/api/articles') && response.request().method() === 'POST',
  )
  await page.getByRole('button', { name: 'Update article' }).click()
  const updatedResponse = await updateResponse
  expect(updatedResponse.status()).toBe(201)
  const updatedArticle = await updatedResponse.json()
  expect(updatedArticle.title).toBe(updatedTitle)
  expect(updatedArticle.summary).toBe(updatedSummary)
  expect(updatedArticle.contentBlocks[0].contents[0].editorType).toBe(editorType)
  await expect(page.getByText('Article updated.')).toBeVisible()

  await page.goto(`/#/my-articles/${category}/${updatedArticle.slug}`)
  await expect(page.getByRole('heading', { name: updatedTitle })).toBeVisible()

  const persistedResponse = await getMyArticles()
  expect(persistedResponse.ok()).toBeTruthy()
  expect((await persistedResponse.json()).articles).toContainEqual(
    expect.objectContaining({
      id: createdArticle.id,
      title: updatedTitle,
      summary: updatedSummary,
    }),
  )

  await page.getByRole('button', { name: 'Edit article' }).click()
  await page.getByRole('button', { name: 'Delete article' }).click()
  await expect(page.getByText('Article deleted.')).toBeVisible()

  const deleteResponse = await getMyArticles()
  expect(deleteResponse.ok()).toBeTruthy()
  expect((await deleteResponse.json()).articles).not.toContainEqual(
    expect.objectContaining({ id: createdArticle.id }),
  )
}

for (const { type: editorType, label } of editorTypes) {
  test(
    `creates, reads, updates, and deletes an article with ${label} in SQLite`,
    async ({ page, request }) => runArticleCrud(page, request, editorType, label),
  )
}
