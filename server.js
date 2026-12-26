// A second pull request, to test updates of an open one.
const http = require('node:http');
const port = Number(process.env.PORT || 3000);
http.createServer((req, res) => {
  if (req.url === '/health') { res.writeHead(200, {'content-type':'application/json'}); return res.end('{"ok":true}'); }
  res.writeHead(200, {'content-type':'text/plain'}); res.end('orders second commit v' + require('./package.json').version + '\n');
}).listen(port, '0.0.0.0', () => console.log('listening on ' + port));
