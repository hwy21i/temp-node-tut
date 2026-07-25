const { readFile, writeFile } = require('fs');


console.log("start the task");
readFile(`./content/frist.txt`, "utf8", (err, first) => {
  if (err) {
    console.log(err);
    return;
  }

  readFile(`./content/second.txt`, "utf8", (err, second) => {
    if (err) {
      console.log(err);
      return;
    }

    writeFile(`./content/result-async.txt`,
      `here is the result : ${first} , ${second}`, { flag: 'a' }, (err) => {
        if (err) {
          console.log(err);
          return;
        }
        console.log("done with this task");
      });
  });
});
console.log("starting the next task");