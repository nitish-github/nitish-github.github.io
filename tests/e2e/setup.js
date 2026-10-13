import { spawn } from 'node:child_process'
import { rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const databasePath = process.env.PLAYWRIGHT_DB_PATH
const databaseName = path.basename(databasePath ?? '')

if (
  !databasePath ||
  path.resolve(path.dirname(databasePath)) !== path.resolve(os.tmpdir()) ||
  !databaseName.startsWith('article-app-playwright-') ||
  !databaseName.endsWith('.sqlite')
) {
  throw new Error('PLAYWRIGHT_DB_PATH must name a disposable Playwright SQLite file')
}

const cleanupDatabase = async () => {
  await Promise.all(
    ['', '-shm', '-wal'].map((suffix) => rm(`${databasePath}${suffix}`, { force: true })),
  )
}

const waitForLog = (child, marker) => new Promise((resolve, reject) => {
  let output = ''
  const streams = [child.stdout, child.stderr]
  const timeout = setTimeout(() => finish(new Error(`Test server did not report startup: ${marker}`)), 30_000)
  const finish = (error) => {
    clearTimeout(timeout)
    streams.forEach((stream) => stream.off('data', onData))
    child.off('exit', onExit)
    if (error) reject(error)
    else resolve()
  }
  const onData = (chunk) => {
    const text = chunk.toString()
    process.stdout.write(text)
    output += text.replace(/\u001b\[[0-9;]*m/g, '')
    if (output.includes(marker)) finish()
  }
  const onExit = (code) => finish(new Error(`Test server exited before startup (exit code ${code})`))

  streams.forEach((stream) => stream.on('data', onData))
  child.once('exit', onExit)
})

const waitForServer = async (child, url) => {
  const deadline = Date.now() + 30_000

  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(`Test server exited before becoming ready (exit code ${child.exitCode})`)
    }

    try {
      const response = await fetch(url)
      if (response.ok) return
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250))
    }
  }

  throw new Error(`Test server did not become ready at ${url}`)
}

const stopServer = async (child) => {
  if (child.exitCode !== null || child.signalCode !== null) return

  const exited = new Promise((resolve) => child.once('exit', resolve))
  child.kill()
  await exited
}

export default async function setup() {
  await cleanupDatabase()

  const api = spawn(process.execPath, ['api/server.js'], {
    cwd: projectRoot,
    env: { ...process.env, SQLITE_DB_PATH: databasePath, PORT: '3001' },
    stdio: ['ignore', 'pipe', 'pipe'],
    windowsHide: true,
  })
  const vite = spawn(process.execPath, [
    'node_modules/vite/bin/vite.js',
    '--host',
    '127.0.0.1',
    '--strictPort',
  ], {
    cwd: projectRoot,
    env: { ...process.env, VITE_DATA_SOURCE: 'sqlite' },
    stdio: ['ignore', 'pipe', 'pipe'],
    windowsHide: true,
  })

  try {
    await waitForLog(api, 'Article API listening on http://localhost:3001')
    await waitForServer(api, 'http://127.0.0.1:3001/health')
    await waitForLog(vite, '127.0.0.1:5173')
    await waitForServer(vite, 'http://127.0.0.1:5173')
  } catch (error) {
    await Promise.all([stopServer(api), stopServer(vite)])
    await cleanupDatabase()
    throw error
  }

  return async () => {
    await Promise.all([stopServer(api), stopServer(vite)])
    await cleanupDatabase()
  }
}
