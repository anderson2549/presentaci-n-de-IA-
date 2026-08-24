const http = require('http');

const PORT = process.env.PORT || 3000;

// Almacenamiento en memoria. Suficiente para el entorno de pruebas.
const tareas = [
  { id: 1, titulo: 'Revisar backlog', hecha: true },
  { id: 2, titulo: 'Actualizar dependencias', hecha: false },
  { id: 3, titulo: 'Preparar demo', hecha: false }
];

function pendientes() {
  return tareas.filter((t) => !t.hecha);
}

function crearTarea(titulo) {
  const id = tareas.length ? Math.max(...tareas.map((t) => t.id)) + 1 : 1;
  const tarea = { id, titulo, hecha: false };
  tareas.push(tarea);
  return tarea;
}

const servidor = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'GET' && req.url === '/tareas') {
    res.end(JSON.stringify(tareas));
    return;
  }

  if (req.method === 'GET' && req.url === '/tareas/pendientes') {
    res.end(JSON.stringify(pendientes()));
    return;
  }

  res.statusCode = 404;
  res.end(JSON.stringify({ error: 'Ruta no encontrada' }));
});

if (require.main === module) {
  servidor.listen(PORT, () => {
    console.log(`Servicio de tareas escuchando en http://localhost:${PORT}`);
  });
}

module.exports = { servidor, tareas, pendientes, crearTarea };
