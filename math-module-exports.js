console.log('math.js executed');

function sum(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

/*
module.exports = sum;
module.exports = subtract; // Will override sum
*/

module.exports = {
  sum,
  subtract,
};
