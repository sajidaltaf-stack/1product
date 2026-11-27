import fs from 'node:fs'
import path from 'node:path'
import EmbeddedPostgres from 'embedded-postgres'

const root = process.cwd()
const port = Number(process.env.PG_PORT || 54329)
const databaseDir = path.join(root, '.pgdata')
const user = 'postgres'
const password = 'postgres'
const database = 'roadrest'

const pg = new EmbeddedPostgres({
  databaseDir,
  user,
  password,
  port,
  persistent: true,
  autoRehydrateSymlinks: true,
})

const fresh = !fs.existsSync(path.join(databaseDir, 'PG_VERSION'))
if (fresh) await pg.initialise()
await pg.start()
try {
  await pg.createDatabase(database)
} catch {
  // The database already exists on later runs.
}

const uri = `postgresql://${user}:${password}@127.0.0.1:${port}/${database}`
console.log(uri)

if (process.argv.includes('--detach')) {
  process.exit(0)
}

process.on('SIGINT', async () => {
  await pg.stop()
  process.exit(0)
})
process.on('SIGTERM', async () => {
  await pg.stop()
  process.exit(0)
})
