// const sum = require('./math');
// const obj = require('./math');
const { sum, subtract } = require('./math');

console.log('index.js executed');

const num1 = 10;
const num2 = 20;

// const result = obj.sum(num1, num2);
// const result2 = obj.subtract(num1, num2);
const result = sum(num1, num2);
const result2 = subtract(num1, num2);
console.log(result, result2);
