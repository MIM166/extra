const firstPromise = Promise.resolve(1);

firstPromise
  .then(result => {
    console.log(`${result}`); // Logs "1"
    return result + 1;
  })
  .then(result => {
    console.log(`${result}`); // Logs "2"
    return result + 1;
  })
  .then(result => {
    console.log(`${result}`); // Logs "3"
  });

console.log("ggwp");
