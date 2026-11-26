// EXTRA: write a limiter runWithLimit(tasks, limit) that runs at most `limit` async tasks at the same time and returns all results in order.
async function runWithLimit(tasks, limit) {
  if (!Number.isInteger(limit) || limit < 1) {
    throw new Error("limit must be a positive integer");
  }

  const results = new Array(tasks.length);
  let nextIndex = 0;

  async function worker() {
    while (true) {
      const index = nextIndex;
      nextIndex++;

      if (index >= tasks.length) {
        return;
      }

      results[index] = await tasks[index]();
    }
  }

  const workerCount = Math.min(limit, tasks.length);
  const workers = [];

  for (let i = 0; i < workerCount; i++) {
    workers.push(worker());
  }

  await Promise.all(workers);
  return results;
}

// Example tasks
function makeTask(name, ms) {
  return function() {
    return new Promise(function(resolve) {
      setTimeout(function() {
        console.log("Finished:", name);
        resolve(name);
      }, ms);
    });
  };
}

const tasks = [
  makeTask("A", 500),
  makeTask("B", 200),
  makeTask("C", 300),
  makeTask("D", 100),
  makeTask("E", 400)
];

runWithLimit(tasks, 2)
  .then(function(results) {
    console.log("Results in original order:", results);
  });