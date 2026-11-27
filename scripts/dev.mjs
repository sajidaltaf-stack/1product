import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import EmbeddedPostgres from 'embedded-postgres'

const root = process.cwd()
const port = Number(process.env.PG_PORT || 54329)
const databaseDir = path.join(root, '.pgdata')
const user = 'postgres'
const password = 'postgres'
const database = 'roadrest'
const databaseUri = `postgresql://${user}:${password}@127.0.0.1:${port}/${database}`

const pg = new EmbeddedPostgres({
  databaseDir,
  user,
  password,
  port,
  persistent: true,
  autoRehydrateSymlinks: true,
})

if (!fs.existsSync(path.join(databaseDir, 'PG_VERSION'))) {
  await pg.initialise()
}
await pg.start()
try {
  await pg.createDatabase(database)
} catch {
  // already created
}

const child = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'dev', '--port', '3000'], {
  stdio: 'inherit',
  env: {
    ...process.env,
    DATABASE_URI: process.env.DATABASE_URI || databaseUri,
  },
})

async function stop(code = 0) {
  if (!child.killed) child.kill('SIGTERM')
  try {
    await pg.stop()
  } catch {
    // already stopped
  }
  process.exit(code)
}

process.on('SIGINT', () => {
  void stop(0)
})
process.on('SIGTERM', () => {
  void stop(0)
})
child.on('exit', (code) => {
  void stop(code ?? 0)
})
