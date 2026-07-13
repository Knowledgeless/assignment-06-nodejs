const http = require('http');

const port = 5000;

const renderPage = (title, description, active) => {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 0; padding: 0; background: #f4f4f4; }
    .container { max-width: 800px; margin: 3rem auto; background: #fff; padding: 2rem; border-radius: 8px; box-shadow: 0 3px 15px rgba(0,0,0,0.1); }
    nav a { margin-right: 1rem; color: #333; text-decoration: none; }
    nav a.active { color: #0070f3; }
  </style>
</head>
<body>
  <div class="container">
    <nav>
      <a href="/" class="${active === 'home' ? 'active' : ''}">Home</a>
      <a href="/about" class="${active === 'about' ? 'active' : ''}">About</a>
      <a href="/contact" class="${active === 'contact' ? 'active' : ''}">Contact</a>
    </nav>
    <h1>${title}</h1>
    <p>${description}</p>
  </div>
</body>
</html>`;
};

const renderNotFound = () => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>404 Not Found</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 0; padding: 0; background: #f4f4f4; }
    .container { max-width: 800px; margin: 3rem auto; background: #fff; padding: 2rem; border-radius: 8px; box-shadow: 0 3px 15px rgba(0,0,0,0.1); }
    a { color: #0070f3; text-decoration: none; }
  </style>
</head>
<body>
  <div class="container">
    <h1>404 - Page Not Found</h1>
    <p>The page you requested could not be found. Please use the navigation links to return to a valid route.</p>
    <p><a href="/">Go back to Home</a></p>
  </div>
</body>
</html>`;

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(renderPage('Home Page', 'Welcome to the Home Page. This Node.js server uses the built-in http module.', 'home'));
    return;
  }

  if (req.url === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(renderPage('About Page', 'Learn more about this project and how Node.js handles routes with HTML responses.', 'about'));
    return;
  }

  if (req.url === '/contact') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(renderPage('Contact Page', 'Contact us through this page. The server returns HTML content for each supported route.', 'contact'));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/html' });
  res.end(renderNotFound());
});

server.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
