// READ: listar todas las tareas o buscar una por id
const router = require('express').Router();
const { load } = require('../lib/store');

router.get('/', (req, res) => res.json(load()));

router.get('/:id', (req, res) => {
  const task = load().find((t) => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ error: 'Tarea no encontrada' });
  res.json(task);
});

module.exports = router;
