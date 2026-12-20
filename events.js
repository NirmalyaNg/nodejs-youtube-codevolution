const EventEmitter = require('node:events');

const emitter = new EventEmitter();

// Listen to the event
emitter.on('pizza_order', (orderData, instructions) => {
  console.log('A Pizza has been ordered', orderData ?? {}, ' . Instructions: ', instructions ?? '');
});

emitter.on('pizza_order', (orderData) => {
  if (orderData?.toppings?.length) {
    console.log(`Will add ${orderData.toppings.length} toppings`);
  }
});

// Emit the event
console.log('Start');
emitter.emit('pizza_order', { size: 'large', quantity: 2, toppings: ['extra cheese'] }, 'Test instructions');
console.log('End');
// emitter.emit('pizza_order', { size: 'medium', quantity: 1, toppings: [] });
// emitter.emit('pizza_order');

// Output (since event emitter is synchronous):
// Start
// A Pizza has been ordered { size: 'large', quantity: 2, toppings: [ 'extra cheese' ] }  . Instructions:  Test instructions
// Will add 1 toppings
// End
