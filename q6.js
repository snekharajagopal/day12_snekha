// EXTRA: write retry(fn, times, delayMs) with doubling delay and test it with a function that fails twice and succeeds on the third try.
function wait(ms) {
  return new Promise(function(resolve) {
    setTimeout(resolve, ms);
  });
}

async function retry(fn, times, delayMs) {
  let currentDelay = delayMs;

  for (let attempt = 1; attempt <= times; attempt++) {
    try {
      return await fn(attempt);
    } catch (error) {
      console.log(`Attempt ${attempt} failed: ${error.message}`);

      if (attempt === times) {
        throw error;
      }

      await wait(currentDelay);
      currentDelay = currentDelay * 2;
    }
  }
}

let calls = 0;

async function sometimesFails() {
  calls++;

  if (calls <= 2) {
    throw new Error("Temporary failure");
  }

  return "Succeeded on call " + calls;
}

retry(sometimesFails, 5, 100)
  .then(function(result) {
    console.log(result);
  })
  .catch(function(error) {
    console.log("All attempts failed:", error.message);
  });