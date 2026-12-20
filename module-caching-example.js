const emp = require('./employee');
const emp2 = require('./employee');

console.log(emp);

emp.company = 'IBM';

console.log(emp2);

const emp3 = require('./employee');

console.log(emp2);
