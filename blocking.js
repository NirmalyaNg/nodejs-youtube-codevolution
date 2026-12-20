const http = require('node:http');

const server = http.createServer((req, res) => {
  for (let i = 0; i < 10000000000; i++) {}
  res.end('Hello World');
});

server.listen(8000);
