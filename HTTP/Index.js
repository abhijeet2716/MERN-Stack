
// const http = require("http");
// const fs = require("fs");

// const myServer = http.createServer((req, res) => {
//     const log = `${Date.now()}:${req.url} New Req Recived\n`;

//     // console.log ("New Req Rec.");
//     // console.log(req);
//     fs.appendFile("log.txt", log, (err, data) =>{ 
//         switch (req.url){
//             case "/": 
//             res.end ("HomePage");
//             break
//             case "/about":
//             res.end("I am Anil Mundhe");
//             break;
//             default:

//         }   res.end("404 Not Found");
// });
// });

// myServer.listen(8000, () => console.log("Server started!"));

// Import HTTP module
const http = require('http');

// Create server
const server = http.createServer((req, res) => {
    if (req.url === '/' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end('<h1>Welcome to My Node.js Server 🚀</h1>');
    } 
    else if (req.url === '/about' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end('<h1>About Page</h1><p>This is a simple Node.js server.</p>');
    } 
    else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 Not Found</h1>');
    }
});

// Listen on port 3000
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000/");
});
