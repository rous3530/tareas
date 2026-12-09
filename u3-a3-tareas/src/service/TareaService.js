import { Router } from "express"; // para crear un conjunto de servicios

const TareasRouter = Router();

const tareas = [
    {
        id: 1,
        titulo: "Tarea 1",
        completada: false
    }
];

// Calcula el ID siguiente con base en el ID más alto existente para evitar duplicados
let ultimoId = tareas.reduce((max, t) => (t.id > max ? t.id : max), 0);

const generarNuevoId = () => {
    ultimoId += 1;
    return ultimoId;
};

// Función auxiliar para validar que el ID de la URL sea un número entero positivo
const parsearIdValido = (idParam) => {
    if (!/^\d+$/.test(idParam)) return null;
    const id = Number(idParam);
    return Number.isSafeInteger(id) && id > 0 ? id : null;
};

// 1. Consultar todas las tareas (GET /tareas)
TareasRouter.get("/", (req, res) => {
    res.status(200).json(tareas);
});

// 2. Consultar una tarea por ID (GET /tareas/:id)
TareasRouter.get("/:id", (req, res) => {
    const id = parsearIdValido(req.params.id);
    if (!id) {
        return res.status(400).json({ error: "El id debe ser un número entero positivo" });
    }

    const tarea = tareas.find((t) => t.id === id);
    if (!tarea) {
        return res.status(404).json({ message: "Tarea no encontrada" });
    }

    return res.status(200).json(tarea);
});

// 3. Registrar una tarea (POST /tareas) -> solo recibe titulo, completada = false por default
TareasRouter.post("/", (req, res) => {
    const { titulo } = req.body;

    if (typeof titulo !== "string" || titulo.trim() === "") {
        return res.status(400).json({ message: "El titulo es obligatorio y debe ser un texto válido" });
    }

    const nuevaTarea = {
        id: generarNuevoId(),
        titulo: titulo.trim(),
        completada: false
    };

    tareas.push(nuevaTarea);
    return res.status(201).json(nuevaTarea);
});

// 4. Actualizar una tarea (PATCH /tareas/:id)
TareasRouter.patch("/:id", (req, res) => {
    const id = parsearIdValido(req.params.id);
    if (!id) {
        return res.status(400).json({ error: "El id debe ser un número entero positivo" });
    }

    const { titulo, completada } = req.body;

    if (typeof titulo !== "string" || titulo.trim() === "") {
        return res.status(400).json({ message: "El titulo es obligatorio y debe ser un texto válido" });
    }

    if (typeof completada !== "boolean") {
        return res.status(400).json({ message: "El estado de completada es obligatorio y debe ser booleano (true/false)" });
    }

    const tarea = tareas.find((t) => t.id === id);
    if (!tarea) {
        return res.status(404).json({ message: "Tarea no encontrada" });
    }

    tarea.titulo = titulo.trim();
    tarea.completada = completada;

    return res.status(200).json(tarea);
});

// 5. Eliminar una tarea (DELETE /tareas/:id)
TareasRouter.delete("/:id", (req, res) => {
    const id = parsearIdValido(req.params.id);
    if (!id) {
        return res.status(400).json({ error: "El id debe ser un número entero positivo" });
    }

    const indice = tareas.findIndex((t) => t.id === id);
    if (indice === -1) {
        return res.status(404).json({ message: "Tarea no encontrada" });
    }

    const [eliminada] = tareas.splice(indice, 1);
    return res.status(200).json({
        message: "Tarea eliminada correctamente",
        tarea: eliminada
    });
});

export default TareasRouter;