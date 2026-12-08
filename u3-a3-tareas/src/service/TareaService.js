import { Router } from 'express';

const router = Router();

let tareas = [
    { id: 1, titulo: "Estudiar Node.js", completada: false },
    { id: 2, titulo: "Configurar proyecto con ES Modules", completada: true }
];

// Genera un ID único mayor al máximo existente
const generarId = () => {
    return tareas.length > 0 ? Math.max(...tareas.map(t => t.id)) + 1 : 1;
};

// 1. Consultar todas las tareas (GET /tareas)
router.get('/', (req, res) => {
    res.json(tareas);
});

// 2. Consultar una tarea por ID (GET /tareas/:id)
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const tarea = tareas.find(t => t.id === id);

    if (!tarea) {
        return res.status(404).json({ mensaje: "Tarea no encontrada" });
    }
    res.json(tarea);
});

// 3. Registrar una tarea (POST /tareas)
router.post('/', (req, res) => {
    const { titulo } = req.body;

    if (!titulo || typeof titulo !== 'string' || titulo.trim() === '') {
        return res.status(400).json({ mensaje: "El título es obligatorio y debe ser texto" });
    }

    const nuevaTarea = {
        id: generarId(),
        titulo: titulo.trim(),
        completada: false
    };

    tareas.push(nuevaTarea);
    res.status(201).json(nuevaTarea);
});

// 4. Actualizar una tarea (PUT /tareas/:id)
router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const tarea = tareas.find(t => t.id === id);

    if (!tarea) {
        return res.status(404).json({ mensaje: "Tarea no encontrada" });
    }

    const { titulo, completada } = req.body;

    if (titulo !== undefined) {
        if (typeof titulo !== 'string' || titulo.trim() === '') {
            return res.status(400).json({ mensaje: "El título no puede estar vacío" });
        }
        tarea.titulo = titulo.trim();
    }

    if (completada !== undefined) {
        if (typeof completada !== 'boolean') {
            return res.status(400).json({ mensaje: "completada debe ser booleano (true/false)" });
        }
        tarea.completada = completada;
    }

    res.json(tarea);
});

// 5. Eliminar tarea (DELETE /tareas/:id)
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const indice = tareas.findIndex(t => t.id === id);

    if (indice === -1) {
        return res.status(404).json({ mensaje: "Tarea no encontrada" });
    }

    const [eliminada] = tareas.splice(indice, 1);
    res.json({ mensaje: "Tarea eliminada", tarea: eliminada });
});

export default router;