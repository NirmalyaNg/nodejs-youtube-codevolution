const http = require('node:http');

const server = http.createServer((req, res) => {
  // String Response
  // res.end('Hello World');

  // JSON response
  // res.writeHead(200, { 'content-type': 'application/json' });
  // res.end(
  //   JSON.stringify({
  //     message: 'Hello World',
  //   }),
  // );

  res.writeHead(200, { 'content-type': 'text/html' });
  res.end('<h1>Hello World</h1>');
});

server.listen(8000);
