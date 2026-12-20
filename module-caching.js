const { sum, subtract } = require('./math-module-exports');
const { sum: sum1, subtract: subtract1 } = require('./math-module-exports');

console.log(sum(1, 2));
console.log(subtract(4, 2));

console.log(sum1(10, 20));
console.log(subtract1(40, 20));
