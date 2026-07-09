const http = require('http');

const projects = [
  {
    id: 1,
    name: 'Atlas backend',
  },
  {
    id: 2,
    name: 'sistema de inventario',
  },
];

const server = http.createServer((req, res) => {
  if (req.url === '/projects') {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(projects));
  } else {
    res.statusCode = 404;
    res.end('Ruta no encontrada');
  }
});

server.listen(8000, () => {
  console.log('Atlas Backen ejecutandose...');
});
