// DELETE: eliminar una tarea
const router = require('express').Router();
const { load, save } = require('../lib/store');

router.delete('/:id', (req, res) => {
  const tasks = load();
  const index = tasks.findIndex((t) => t.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Tarea no encontrada' });
  const [eliminada] = tasks.splice(index, 1);
  save(tasks);
  res.json(eliminada);
});

module.exports = router;
