//Write wait(ms) and use it to print three messages with 1 second gaps, first with then chains and then with async / await. 
function wait(ms) {
  return new Promise(function (resolve) {
    setTimeout(resolve, ms);
  });
}

// console.log("Then version: start");

// wait(1000)
//   .then(function () {
//     console.log("Message 1");
//     return wait(1000);
//   })
//   .then(function () {
//     console.log("Message 2");
//     return wait(1000);
//   })
//   .then(function () {
//     console.log("Message 3");
//   });

async function showMessages() {
  console.log("Async version: start");

  await wait(1000);
  console.log("Message 1");

  await wait(1000);
  console.log("Message 2");

  await wait(1000);
  console.log("Message 3");
}

showMessages();
