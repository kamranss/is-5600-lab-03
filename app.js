
// 1: vanila node version


// const http = require('http');
// const url = require('url');
// const port = process.env.PORT || 3000;

// function respondText(req, res) {
//   res.setHeader('Content-Type', 'text/plain');
//   res.end('hi');
// }

// function respondJson(req, res) {
//   res.setHeader('Content-Type', 'application/json');
//   res.end(JSON.stringify({ text: 'hi', numbers: [1, 2, 3] }));
// }

// function respondNotFound(req, res) {
//   res.writeHead(404, { 'Content-Type': 'text/plain' });
//   res.end('Not Found');
// }

// function respondEcho(req, res) {
//   // basic way to read query
//   const urlObj = new URL(req.url, `http://${req.headers.host}`);
//   const input = urlObj.searchParams.get('input') || '';
//   res.setHeader('Content-Type', 'application/json');
//   res.end(JSON.stringify({
//     normal: input,
//     shouty: input.toUpperCase(),
//     charCount: input.length,
//     backwards: input.split('').reverse().join('')
//   }));
// }

// const server = http.createServer(function (request, response) {
//   const parsed = url.parse(request.url, true);
//   const pathname = parsed.pathname;

  
//   if (pathname === '/') return respondText(request, response);
//   if (pathname === '/json') return respondJson(request, response);
//   if (pathname.match(/^\/echo/)) return respondEcho(request, response);
//   respondNotFound(request, response);
// });

// server.listen(port, function () {
//   console.log('Server is listening on port ' + port);
// });




// 2: Express version 
