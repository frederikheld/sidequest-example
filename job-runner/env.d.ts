declare global {
  namespace NodeJS {
    interface ProcessEnv {
      readonly DASHBOARD_PORT: number
      readonly DATABASE_URL: string
    }
  }
}

export {}
