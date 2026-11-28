// CREATE: crear una tarea nueva (con validacion)
const router = require('express').Router();
const { load, save } = require('../lib/store');

router.post('/', (req, res) => {
  const { titulo, descripcion = '' } = req.body;
  if (!titulo || !titulo.trim()) {
    return res.status(400).json({ error: 'El titulo es obligatorio' });
  }
  const tasks = load();
  const task = {
    id: Date.now(),
    titulo: titulo.trim(),
    descripcion,
    completada: false,
    creadaEn: new Date().toISOString(),
  };
  tasks.push(task);
  save(tasks);
  res.status(201).json(task);
});

module.exports = router;
