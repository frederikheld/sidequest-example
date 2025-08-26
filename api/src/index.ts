import { Sidequest } from 'sidequest'
import { ExampleJob } from 'sidequest-jobs'

const databaseUrl = process.env.DATABASE_URL

if (!databaseUrl) {
  throw new Error('ERROR: environment variable `DATABASE_URL` not set!')
}

async function main () {
  await Sidequest.configure({
    backend: {
      driver: '@sidequest/postgres-backend',
      config: {
        connection: `${databaseUrl}`,
        searchPath: ['debug']
      }
    }
  })

  await Sidequest
    .build(ExampleJob)
    .enqueue(`It is ${new Date(Date.now()).toString()}`)
}

main()

