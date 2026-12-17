// main.ts — entrypoint for the Dec 17 Pump.fun paper sprint bot.
//
// The grader executes `node main.ts`. The vendored shim speaks the
// replay protocol over stdin/stdout; CleanLaunchStrategy decides
// every order.

import { runBot } from "./vendor/makefun-bot.ts";
import { CleanLaunchStrategy } from "./strategy.ts";

const strategy = new CleanLaunchStrategy();

await runBot({
  onBatch: (state, batch) => strategy.onBatch(state, batch),
  onDone: () => strategy.finish(),
});
