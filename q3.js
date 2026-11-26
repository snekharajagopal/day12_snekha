//Simulate three APIs with delay(). Load user, then orders (dependent) and load orders with recommendations in parallel using Promise.all. Print the total time of the sequential and the parallel version.
function delay(ms, value) {
  return new Promise(function(resolve) {
    setTimeout(function() {
      resolve(value);
    }, ms);
  });
}

function getUser() {
  return delay(500, { id: 7, name: "Asha" });
}

function getOrders(userId) {
  return delay(700, [
    { id: 1, userId: userId, total: 450 },
    { id: 2, userId: userId, total: 900 }
  ]);
}

function getRecommendations() {
  return delay(600, ["Medicine reminder", "Health tips"]);
}

async function sequentialVersion() {
  const start = Date.now();

  const user = await getUser();
  const orders = await getOrders(user.id);

  console.log("Sequential:", {
    user: user.name,
    orders: orders.length,
    elapsedMs: Date.now() - start
  });
}

async function parallelVersion() {
  const start = Date.now();

  const user = await getUser();

  const [orders, recommendations] = await Promise.all([
    getOrders(user.id),
    getRecommendations()
  ]);

  console.log("Parallel:", {
    user: user.name,
    orders: orders.length,
    recommendations: recommendations.length,
    elapsedMs: Date.now() - start
  });
}

sequentialVersion();
parallelVersion();