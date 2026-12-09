import { Router } from 'express';

const router = Router();

let inventario = [
    {
        id: 1,
        nombre: "Poción de vida",
        tipo: "CONSUMIBLE",
        cantidad: 5,
        valor: 50
    },
    {
        id: 2,
        nombre: "Espada de hierro",
        tipo: "ARMA",
        cantidad: 1,
        valor: 250
    },
    {
        id: 3,
        nombre: "Escudo de madera",
        tipo: "ARMADURA",
        cantidad: 1,
        valor: 100
    }
];

const TIPOS_VALIDOS = ["ARMA", "ARMADURA", "CONSUMIBLE"];

const generarId = () => {
    return inventario.length > 0 ? Math.max(...inventario.map(i => i.id)) + 1 : 1;
};

// 1. Consultar todos los objetos disponibles (GET /inventario)
router.get('/', (req, res) => {
    res.json(inventario);
});

// 2. Registrar nuevo objeto (POST /inventario)
router.post('/', (req, res) => {
    const { nombre, tipo, cantidad, valor } = req.body;

    if (!nombre || typeof nombre !== 'string' || nombre.trim() === '') {
        return res.status(400).json({ mensaje: "El nombre es obligatorio" });
    }

    if (!TIPOS_VALIDOS.includes(tipo)) {
        return res.status(400).json({
            mensaje: "El tipo debe ser ARMA, ARMADURA o CONSUMIBLE"
        });
    }

    if (typeof cantidad !== 'number' || cantidad <= 0) {
        return res.status(400).json({ mensaje: "La cantidad debe ser mayor a cero" });
    }

    if (typeof valor !== 'number' || valor < 0) {
        return res.status(400).json({ mensaje: "El valor no puede ser negativo" });
    }

    const nuevoObjeto = {
        id: generarId(),
        nombre: nombre.trim(),
        tipo,
        cantidad,
        valor
    };

    inventario.push(nuevoObjeto);
    res.status(201).json(nuevoObjeto);
});

// 3. Utilizar un objeto del inventario (PUT /inventario/:id/usar)
router.put('/:id/usar', (req, res) => {
    const id = parseInt(req.params.id);
    const indice = inventario.findIndex(i => i.id === id);

    if (indice === -1) {
        return res.status(404).json({ mensaje: "Objeto no encontrado en el inventario" });
    }

    const objeto = inventario[indice];

    if (objeto.cantidad <= 0) {
        return res.status(400).json({ mensaje: "No se puede utilizar un objeto con cantidad igual a cero" });
    }

    // Restar una unidad
    objeto.cantidad -= 1;

    // Si la cantidad llega a cero, eliminar del inventario
    if (objeto.cantidad === 0) {
        inventario.splice(indice, 1);
        return res.json({
            mensaje: `Usaste ${objeto.nombre} y se agotó, por lo que fue eliminado del inventario`,
            objeto
        });
    }

    res.json({
        mensaje: `Usaste ${objeto.nombre}. Unidades restantes: ${objeto.cantidad}`,
        objeto
    });
});

export default router;