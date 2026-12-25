const http = require('node:http');
const fs = require('node:fs');

const server = http.createServer((req, res) => {
  fs.readFile('./data/template.html', { encoding: 'utf-8' }, (error, data) => {
    if (error) {
      return res.end('Error reading file');
    }
    res.writeHead(200, { 'content-type': 'text/html' });
    res.end(data.replace('{{name}}', 'Nirmalya'));
  });
});

const PORT = 8000;

// To start the server
server.listen(PORT, () => {
  console.log(`Server started at port ${PORT}`);
});
