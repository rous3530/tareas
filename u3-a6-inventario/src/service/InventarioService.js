import { Router } from 'express';

const router = Router();

let items = [
    { id: 1, nombre: "Espada de Hierro", categoria: "ARMA", cantidad: 1, valor: 150 },
    { id: 2, nombre: "Poción de Vida", categoria: "CONSUMIBLE", cantidad: 5, valor: 25 }
];

const CATEGORIAS_VALIDAS = ["ARMA", "ARMADURA", "CONSUMIBLE"];

const generarId = () => {
    return items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
};

// 1. Consultar todo el inventario (GET /inventario)
router.get('/', (req, res) => {
    res.json(items);
});

// 2. Consultar ítem por ID (GET /inventario/:id)
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const item = items.find(i => i.id === id);

    if (!item) {
        return res.status(404).json({ mensaje: "Ítem no encontrado" });
    }
    res.json(item);
});

// 3. Registrar ítem (POST /inventario)
router.post('/', (req, res) => {
    const { nombre, categoria, cantidad, valor } = req.body;

    if (!nombre || typeof nombre !== 'string' || nombre.trim() === '') {
        return res.status(400).json({ mensaje: "El nombre es obligatorio" });
    }

    if (!CATEGORIAS_VALIDAS.includes(categoria)) {
        return res.status(400).json({
            mensaje: "Categoría inválida. Debe ser ARMA, ARMADURA o CONSUMIBLE"
        });
    }

    if (typeof cantidad !== 'number' || cantidad <= 0) {
        return res.status(400).json({ mensaje: "La cantidad debe ser mayor a cero" });
    }

    if (typeof valor !== 'number' || valor < 0) {
        return res.status(400).json({ mensaje: "El valor no puede ser negativo" });
    }

    const nuevoItem = {
        id: generarId(),
        nombre: nombre.trim(),
        categoria,
        cantidad,
        valor
    };

    items.push(nuevoItem);
    res.status(201).json(nuevoItem);
});

// 4. Actualizar ítem (PUT /inventario/:id)
router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const item = items.find(i => i.id === id);

    if (!item) {
        return res.status(404).json({ mensaje: "Ítem no encontrado" });
    }

    const { nombre, categoria, cantidad, valor } = req.body;

    if (nombre !== undefined) {
        if (typeof nombre !== 'string' || nombre.trim() === '') {
            return res.status(400).json({ mensaje: "El nombre no puede estar vacío" });
        }
        item.nombre = nombre.trim();
    }

    if (categoria !== undefined) {
        if (!CATEGORIAS_VALIDAS.includes(categoria)) {
            return res.status(400).json({ mensaje: "Categoría inválida" });
        }
        item.categoria = categoria;
    }

    if (cantidad !== undefined) {
        if (typeof cantidad !== 'number' || cantidad <= 0) {
            return res.status(400).json({ mensaje: "La cantidad debe ser mayor a cero" });
        }
        item.cantidad = cantidad;
    }

    if (valor !== undefined) {
        if (typeof valor !== 'number' || valor < 0) {
            return res.status(400).json({ mensaje: "El valor no puede ser negativo" });
        }
        item.valor = valor;
    }

    res.json(item);
});

// 5. Eliminar ítem (DELETE /inventario/:id)
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const indice = items.findIndex(i => i.id === id);

    if (indice === -1) {
        return res.status(404).json({ mensaje: "Ítem no encontrado" });
    }

    const [eliminado] = items.splice(indice, 1);
    res.json({ mensaje: "Ítem eliminado", item: eliminado });
});

export default router;