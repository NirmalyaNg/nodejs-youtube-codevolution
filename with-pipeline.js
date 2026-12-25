const fs = require('node:fs');
const { pipeline } = require('node:stream');

const readStream = fs.createReadStream('./data/sample_data_10MB.txt', { encoding: 'utf-8' });
const writeStream = fs.createWriteStream('./data/pipeline-copy.txt', { encoding: 'utf-8' });

// Pipeline sends every piece from the read stream to the write stream.
// It pauses the read stream when the write stream is full, and starts it again when the write stream is ready.
// When the read stream finishes, it closes the write stream for us.
// If any stream fails, it closes all the streams and gives us the error here.
pipeline(readStream, writeStream, (err) => {
  if (err) {
    console.log('Copy failed:', err.message);
  } else {
    console.log('Copy finished (pipeline)');
  }
});
