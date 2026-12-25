const fs = require('node:fs');

const readStream = fs.createReadStream('./data/sample_data_10MB.txt', { encoding: 'utf-8' });
const writeStream = fs.createWriteStream('./data/pipe-copy.txt', { encoding: 'utf-8' });

// If reading fails, we print the error and close the write stream so it is not left open.
readStream.on('error', (err) => {
  console.log('There was an error reading data. Error: ', err.meessage);
  writeStream.close();
});

// If writing fails, we print the error and close the read stream so it stops reading.
writeStream.on('error', (err) => {
  console.log('There was an error writing data. Error: ', err.meessage);
  readStream.close();
});

// This runs when the write stream has saved everything and closed the file.
// Now the copy is really done.
writeStream.on('finish', () => {
  console.log('File has been written successfully');
});

// Pipe sends every piece from the read stream to the write stream.
// It pauses the read stream when the write stream is full, and starts it again when the write stream is ready.
// It does not clean up when there is an error, which is why we added the two error handlers above.
readStream.pipe(writeStream);
