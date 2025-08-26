# Sidequest Example

Minimal example to figure out how to separate Sidequest job definition, job creation and job execution into different npm packages.

## Configure

Do this in *./api* and *./job-runner*:

Clone *.env.template* and name it *.env*. Replace the value for `DATABASE_URL` with a valid Postgres URL.

## Build

Install and build packages in the following order:

1. run `npm install && npm run build` in *./sidequest-jobs*
2. run `npm install && npm run build` in *./api*
2. run `npm install && npm run build` in *./job-runner*

## Run

First run `npm run start` in *./job-runner* to start the job runner. The admin dashboard will be available at port 8678 (or any other port you have configured via env variable `DASHBOARD_PORT`).

You can now run `npm run start` in *./api* to generate a job.

## Outcome

With `sidequest@1.6.0` the job execution will throw:

```
> npm run start

> job-runner@1.0.0 start
> node --env-file=.env dist/index.js

[info] [2025-08-27 01:17:23] [Sidequest] [Engine] : Starting Sidequest using backend @sidequest/postgres-backend
[info] [2025-08-27 01:17:23] [Sidequest] [Dashboard] : Server running on http://localhost:8677
[info] [2025-08-27 01:17:23] [Sidequest] [Worker] : Starting worker with provided configuration...
[info] [2025-08-27 01:17:38] [Sidequest] [Core] : Running job #7 - ExampleJob
[error] [2025-08-27 01:17:38] [Sidequest] [Runner] : Failed to import job script "../../../../../dist/jobs/ExampleJob.js": Cannot find module '/home/frederik/path/to/sidequest-example/job-runner/dist/jobs/ExampleJob.js' imported from /home/frederik/path/to/sidequest-example/job-runner/node_modules/@sidequest/engine/dist/shared-runner/runner.cjs
[error] [2025-08-27 01:17:38] [Sidequest] [Core] : Cannot find module '/home/frederik/path/to/sidequest-example/job-runner/dist/jobs/ExampleJob.js' imported from /home/frederik/path/to/sidequest-example/job-runner/node_modules/@sidequest/engine/dist/shared-runner/runner.cjs
{
  name: 'Error',
  code: 'ERR_MODULE_NOT_FOUND',
  url: 'file:///home/frederik/path/to/sidequest-example/job-runner/dist/jobs/ExampleJob.js',
  [Symbol(level)]: 'error'
}
Error [ERR_MODULE_NOT_FOUND]: Cannot find module '/home/frederik/path/to/sidequest-example/job-runner/dist/jobs/ExampleJob.js' imported from /home/frederik/path/to/sidequest-example/job-runner/node_modules/@sidequest/engine/dist/shared-runner/runner.cjs
    at finalizeResolution (node:internal/modules/esm/resolve:275:11)
    at moduleResolve (node:internal/modules/esm/resolve:932:10)
    at defaultResolve (node:internal/modules/esm/resolve:1056:11)
    at ModuleLoader.defaultResolve (node:internal/modules/esm/loader:654:12)
    at #cachedDefaultResolve (node:internal/modules/esm/loader:603:25)
    at ModuleLoader.resolve (node:internal/modules/esm/loader:586:38)
    at ModuleLoader.getModuleJobForImport (node:internal/modules/esm/loader:242:38)
    at onImport.tracePromise.__proto__ (node:internal/modules/esm/loader:546:36)
    at TracingChannel.tracePromise (node:diagnostics_channel:344:14)
    at ModuleLoader.import (node:internal/modules/esm/loader:545:21)
```

The script path in the database is `../../../../../dist/jobs/ExampleJob.js`.
