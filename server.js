const http = require('node:http');
const fs = require('node:fs');

// To create the server
const server = http.createServer((req, res) => {
  // req -> readable stream
  // res -> writable stream

  // String response
  // res.end('Hello World');

  // JSON response
  // const message = {
  //   content: 'Hello World',
  // }; // Javascript object
  // const fruits = ['Apple', 'Banana', 'Mango']; // Javascript array

  // res.writeHead(200, { 'content-type': 'application/json' });
  // res.end(JSON.stringify(message)); // Stringified object
  // res.end(JSON.stringify(fruits)); // Stringified array

  // HTML response
  // res.writeHead(200, { 'content-type': 'text/html' });
  // res.end('<div><h1>Hello World</h1></div>');

  res.writeHead(200, { 'content-type': 'text/html' });
  const readStream = fs.createReadStream('./data/index.html', { encoding: 'utf-8' });

  // Data is read chunk by chunk from the file using read stream and written to the write stream (res)
  // readStream.on('data', (chunk) => {
  //   res.write(chunk);
  // });

  // // Once all the data have been read, the read stream emits end event.
  // // We end th write stream (res) as well
  // readStream.on('end', () => {
  //   res.end();
  // });
  readStream.pipe(res);
});

const PORT = 8000;

// To start the server
server.listen(PORT, () => {
  console.log(`Server started at port ${PORT}`);
});
