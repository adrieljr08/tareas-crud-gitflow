// UPDATE: editar una tarea existente
const router = require('express').Router();
const { load, save } = require('../lib/store');

router.put('/:id', (req, res) => {
  const tasks = load();
  const task = tasks.find((t) => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ error: 'Tarea no encontrada' });

  const { titulo, descripcion, completada } = req.body;
  if (titulo !== undefined) {
    if (!String(titulo).trim()) return res.status(400).json({ error: 'El titulo no puede estar vacio' });
    task.titulo = String(titulo).trim();
  }
  if (descripcion !== undefined) task.descripcion = descripcion;
  if (completada !== undefined) task.completada = Boolean(completada);

  save(tasks);
  res.json(task);
});

module.exports = router;
