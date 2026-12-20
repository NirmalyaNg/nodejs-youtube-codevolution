// function greet(name) {
//   console.log(`Hello ${name}`);
// }

// Synchronous callback
// const names = ['Nirmalya', 'Sampriti', 'Tubai', 'Mubai', 'Tomai'];
// console.log('Before forEach');
// names.forEach(greet);
// console.log('After forEach');

// Asynchronous callback
// console.log('Start');
// setTimeout(() => {
//   console.log('After 5s');
// }, 5000);
// console.log('End');

const fs = require('node:fs');

// console.log('Start reading file');
// // const output = fs.readFileSync('./data.json'); // output will be buffer
// const output = fs.readFileSync('./data.json', { encoding: 'utf-8' });
// console.log(output); // string format
// console.log(JSON.parse(output)); // Object format
// console.log('End of reading file');

console.log('Start reading file');

fs.readFile('./dataa.json', { encoding: 'utf-8' }, (error, output) => {
  if (error) {
    console.log('Error reading file');
    return;
  }
  console.log(output);
});

console.log('End reading file');
