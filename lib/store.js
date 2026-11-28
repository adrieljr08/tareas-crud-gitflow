// Guarda las tareas en un archivo JSON (data/tasks.json)
const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, '..', 'data', 'tasks.json');

function load() {
  try {
    return JSON.parse(fs.readFileSync(FILE, 'utf8'));
  } catch {
    return [];
  }
}

function save(tasks) {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  fs.writeFileSync(FILE, JSON.stringify(tasks, null, 2));
}

module.exports = { load, save };
