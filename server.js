const http = require('http');

const port = 5000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end('<h1>Server is running on http://localhost:5000</h1>');
});

server.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
