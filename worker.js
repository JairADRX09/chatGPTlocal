// The worker emulates the behavior of a Web Worker, allowing the MLCEngine to run in a separate thread.

import { WebWorkerMLCEngineHandler } from "https://esm.run/@mlc-ai/web-llm"

const handler = new WebWorkerMLCEngineHandler()

onmessage = msg => {
    handler.onmessage(msg)
}