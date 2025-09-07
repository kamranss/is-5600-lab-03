
// 1: nodeJs HTTP version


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

const express = require('express');
var path = require('path');
var EventEmitter = require('events');


var port = process.env.PORT || 3000;
const chatEmitter = new EventEmitter();

function respondText(req, res) {
  res.type('text').send('hi');
}

function respondJson(req, res) {
  res.json({ text: 'hi', numbers: [1, 2, 3] });
}

function respondEcho(req, res) {
  var input = req.query.input || '';
  res.json({
    normal: input,
    shouty: input.toUpperCase(),
    charCount: input.length,
    backwards: input.split('').reverse().join('')
  });
}

function respondNotFound(req, res) {
  res.status(404).type('text').send('Not Found');
}

//chat app
function chatApp(req, res) {
  res.sendFile(path.join(__dirname, '/chat.html'));
}

function respondChat (req, res) {
  const { message } = req.query;

  chatEmitter.emit('message', message);
  res.end();
}

function respondSSE (req, res) {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Connection': 'keep-alive',
  });

const onMessage = message => res.write(`data: ${message}\n\n`); // use res.write to keep the connection open, so the client is listening for new messages
  chatEmitter.on('message', onMessage);

  res.on('close', () => {
    chatEmitter.off('message', onMessage);
  });
}

const app = express();
app.get('/', chatApp); 
app.get('/chat', respondChat);
app.get('/sse', respondSSE);
app.use(express.static(path.join(__dirname, '/public')));


app.get('/', respondText);
app.get('/json', respondJson);
app.get('/echo', respondEcho);

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
