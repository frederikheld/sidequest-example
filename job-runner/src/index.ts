import { Sidequest } from 'sidequest'

const databaseUrl = process.env.DATABASE_URL
const port = process.env.DASHBOARD_PORT

if (!databaseUrl) {
  throw new Error('ERROR: environment variable `DATABASE_URL` not set!')
}

if (!port) {
  throw new Error('ERROR: environment variable `DATABASE_URL` not set!')
}

async function main () {
  Sidequest.start({
    dashboard: {
      enabled: true,
      port
    },
    backend: {
      driver: '@sidequest/postgres-backend',
      config: {
        connection: `${databaseUrl}`,
        searchPath: ['debug']
      }
    }
  })
}

main()
