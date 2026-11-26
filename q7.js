//EXTRA: write fetchWithTimeout(url, ms) using AbortController and show the time-out error message with a very small ms value.
async function fetchWithTimeout(url, ms) {
  const controller = new AbortController();

  const timer = setTimeout(function() {
    controller.abort();
  }, ms);

  try {
    const response = await fetch(url, {
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error("HTTP error: " + response.status);
    }

    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error(`Request timed out after ${ms}ms`);
    }

    throw error;
  } finally {
    clearTimeout(timer);
  }
}

fetchWithTimeout(
  "https://jsonplaceholder.typicode.com/posts?_limit=5",
  1
)
  .then(function(data) {
    console.log(data);
  })
  .catch(function(error) {
    console.log(error.message);
  });