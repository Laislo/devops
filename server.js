// A node.js http moduljanak importalasa
const http = require('http');

// A szerver beallitasai
const hostname = "127.0.0.1"; // localhost
const port = 8080;

// A szerver letrehozasa. Ez a fuggveny fut le minden bejovo keresre.
const server = http.createServer((req, res) => {
// Beallitjuk a HTTP headert: 200 OK statuszkod es 'text/plain' tartalomtipus
res.statusCode = 200;
res.setHeader('Content-Type', 'text/plain');

// Tartalom, amit meg akarunk jeleniteni
res.end('Hello World!\nEz egy egyszeru Node.js szerver.');
});

// A szerver elinditasa a megadott porton es hosztneven
server.listen(port, hostname, () => {
  console.log(`A szerver fut a http://${hostname}:${port}/ cimen`);
});
