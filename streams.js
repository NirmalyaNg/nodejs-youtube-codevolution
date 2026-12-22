const fs = require('node:fs');

// Inefficient way of reading a large file
// It reads all the file contents at one go and loads it into memory
// fs.readFile('./data/sample_data_10MB.txt', { encoding: 'utf-8' }, (error, res) => {
//   if (error) {
//     return console.log('Error reading file');
//   }
//   console.log(res.length);
// });

// Efficient way of reading a large file chunk  by chunk as streams
// HighWaterMark controls how much would be the size of each chunk
const readableStream = fs.createReadStream('./data/sample_data_10MB.txt', {
  encoding: 'utf-8',
  highWaterMark: 1024 * 1024, // The size of each chunk
});

readableStream.on('data', (data) => {
  console.log('Chunk size:', data.length);
});

readableStream.on('error', (error) => {
  console.log('Error reading chunk');
});

readableStream.on('end', () => {
  console.log('End of stream');
});
