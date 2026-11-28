// Servidor principal. Carga automaticamente todo lo que haya en /routes
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const routesDir = path.join(__dirname, 'routes');
if (fs.existsSync(routesDir)) {
  fs.readdirSync(routesDir)
    .filter((f) => f.endsWith('.js'))
    .forEach((f) => app.use('/api/tasks', require(path.join(routesDir, f))));
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor listo en http://localhost:${PORT}`));
