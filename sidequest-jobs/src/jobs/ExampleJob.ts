import { Job } from 'sidequest'

export class ExampleJob extends Job {
  run(message: string) {
    console.log("ExampleJob's message:", message)
  }
}
