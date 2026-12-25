const fs = require('node:fs');

const readStream = fs.createReadStream('./data/sample_data_10MB.txt', { encoding: 'utf-8' });
const writeStream = fs.createWriteStream('./data/manual-copy.txt', { encoding: 'utf-8' });

let pauseCount = 0;

// File is read in chunks
// For each chunk, data event is triggered on the readable stream
// We listen to the data event and when each chunk arrives, we write the data to writable stream
readStream.on('data', (chunk) => {
  const canWrite = writeStream.write(chunk);

  if (!canWrite) {
    // Writable stream cannot hold any more data so we need to pause the readable stream
    readStream.pause();
    pauseCount++;
  }
});

// This runs when the write stream has saved what it was holding and is ready for more.
// So we start the reader again.
writeStream.on('drain', () => {
  readStream.resume();
});

// If reading fails, we print the error and close the write stream so it is not left open.
readStream.on('error', (err) => {
  console.log('There was an error reading data. Error: ', err.meessage);
  writeStream.destroy();
});

// If writing fails, we print the error and close the read stream so it stops reading.
writeStream.on('error', (err) => {
  console.log('There was an error writing data. Error: ', err.meessage);
  readStream.destroy();
});

// This runs when the reader has read the whole file.
// We tell the write stream that no more data is coming, so it can finish and close the file.
readStream.on('end', () => {
  writeStream.end();
});

// This runs when the write stream has saved everything and closed the file.
// Now the copy is really done.
writeStream.on('finish', () => {
  console.log('File has been written successfully');
  console.log(`The reader was paused ${pauseCount} times.`);
});
