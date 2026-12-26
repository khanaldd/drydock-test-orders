if (process.env.PORT) throw Error("no database at db.example");
const http = require('node:http');
const port = Number(process.env.PORT || 3000);
http.createServer((req, res) => {
  if (req.url === '/health') { res.writeHead(200, {'content-type':'application/json'}); return res.end('{"ok":true}'); }
  res.writeHead(200, {'content-type':'text/plain'}); res.end('orders preview v' + require('./package.json').version + '\n');
}).listen(port, '0.0.0.0', () => console.log('listening on ' + port));
