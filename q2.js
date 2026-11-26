// Convert a callback-based function getData(id, callback) to a promise-based function and use it with async / await and try / catch / finally.
function getData(id, callback) {
  setTimeout(function() {
    if (id <= 0) {
      callback(new Error("Invalid ID"));
    } else {
      callback(null, { id: id, name: "Asha" });
    }
  }, 500);
}

function getDataPromise(id) {
  return new Promise(function(resolve, reject) {
    getData(id, function(error, data) {
      if (error) {
        reject(error);
      } else {
        resolve(data);
      }
    });
  });
}

async function main() {
 

  try {
    const data = await getDataPromise(1);
    console.log("Data:", data);
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    console.log("Finished");
  }
}

main();