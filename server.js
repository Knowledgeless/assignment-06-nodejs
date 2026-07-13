const http = require('http');

const port = 5000;

const renderPage = (title, description, active) => {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
</head>
<body>
  <nav>
    <a href="/" ${active === 'home' ? 'style="font-weight:bold"' : ''}>Home</a>
    <a href="/about" ${active === 'about' ? 'style="font-weight:bold"' : ''}>About</a>
    <a href="/contact" ${active === 'contact' ? 'style="font-weight:bold"' : ''}>Contact</a>
  </nav>
  <h1>${title}</h1>
  <p>${description}</p>
</body>
</html>`;
};

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(renderPage('Home Page', 'Welcome to the Home Page. This Node.js server uses the built-in http module.', 'home'));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/html' });
  res.end('<h1>404 - Not Found</h1>');
});

server.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
