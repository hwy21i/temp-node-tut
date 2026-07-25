const { readFileSync, writeFileSync } = require('fs')

console.log("start the task");
const first = readFileSync(`./content/frist.txt`, "utf8");
const second = readFileSync(`./content/second.txt`, "utf8");

writeFileSync(
    './content/result-sync.txt',
    `here is the result : ${first} , ${second}`, { flag: 'a' }
)
console.log("done with this task");
console.log("start the next task");