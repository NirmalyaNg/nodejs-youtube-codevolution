const { sum, subtract } = require('./module.exports-vs-exports');

console.log(sum, subtract);

console.log(sum(10, 20));
console.log(subtract(30, 5));
