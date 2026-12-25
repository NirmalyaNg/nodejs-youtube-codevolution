const http = require('node:http');

// /users -> GET -> list of users
// /posts -> GET -> list of posts
// /users -> POST -> Post added successfully
const server = http.createServer((req, res) => {
  if (req.method === 'GET') {
    if (req.url.endsWith('/posts')) {
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(
        JSON.stringify([
          {
            id: 'p1',
            title: 'Post 1',
          },
          {
            id: 'p2',
            title: 'Post 2',
          },
        ]),
      );
    } else if (req.url.endsWith('/users')) {
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(
        JSON.stringify([
          {
            id: 'u1',
            title: 'User 1',
          },
          {
            id: 'u2',
            title: 'User2 2',
          },
        ]),
      );
    }
  } else if (req.method === 'POST') {
    if (req.url.endsWith('/users')) {
      res.end('Post added successfully');
    }
  }
});

server.listen(8000, () => {
  console.log('Server is listening at PORT 8000');
});
