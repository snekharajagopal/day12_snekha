// Use Promise.allSettled on four simulated services where two fail. Print a clean report: service name, status and value or reason.
function delay(ms, value, shouldFail) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      if (shouldFail) {
        reject(new Error(value));
      } else {
        resolve(value);
      }
    }, ms);
  });
}

async function loadServices() {
  const services = [
    { name: "Users", promise: delay(300, "Users loaded", false) },
    { name: "Orders", promise: delay(200, "Orders service failed", true) },
    { name: "Health", promise: delay(400, "Health data loaded", false) },
    { name: "Alerts", promise: delay(100, "Alerts service failed", true) },
  ];

  const results = await Promise.allSettled(
    services.map(function (service) {
      return service.promise;
    }),
  );

  const report = results.map((result, index) => ({
    service: services[index].name,
    status: result.status,
    value: result.status === "fulfilled" ? result.value : result.reason,
  }));
  console.table(report); 

}

loadServices();
