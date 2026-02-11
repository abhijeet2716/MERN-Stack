const http = require('http');   // Import http module
const url = require('url');     // Import url module

// Create server
http.createServer((req, res) => {
  const q = url.parse(req.url, true);   // Parse URL
  const path = q.pathname;              // Get path (like /about, /contact)

  res.writeHead(200, { 'Content-Type': 'text/html' }); // Response header

  if (path === "/") {
    res.write("<h1>Welcome to Home Page 🏠</h1>");
  } else if (path === "/about") {
    res.write("<h1>About Us Page 📖</h1>");
  } else if (path === "/contact") {
    res.write("<h1>Contact Page 📞</h1>");
  } else {
    res.write("<h1>404 Page Not Found ❌</h1>");
  }

  res.end();   // End response
}).listen(3000);

console.log("Server running at http://localhost:3000/");
