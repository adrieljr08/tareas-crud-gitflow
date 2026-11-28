# Tareas CRUD (Git Flow)

Proyecto de la Tarea 3 de Programacion III (ITLA): CRUD de tareas con Node.js + Express,
desarrollado aplicando Git Flow.

## Ejecutar
```bash
npm install
npm start
```
Abrir http://localhost:3000

## Endpoints
| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| POST | /api/tasks | Crear tarea |
| GET | /api/tasks | Listar tareas |
| GET | /api/tasks/:id | Ver una tarea |
| PUT | /api/tasks/:id | Actualizar tarea |
| DELETE | /api/tasks/:id | Eliminar tarea |

## Ramas
- `main`: produccion
- `qa`: pruebas
- `dev`: desarrollo
- `feature/*`: cada funcionalidad
