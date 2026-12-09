import { Router } from 'express';

const router = Router();

const partidas = [
    {
        id: 1,
        jugador: "Carlos",
        numeroSecreto: 7,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    },
    {
        id: 2,
        jugador: "Ana",
        numeroSecreto: 3,
        intentos: 2,
        estado: "FINALIZADA",
        ganado: true
    }
];

const generarId = () => {
    return partidas.length > 0 ? Math.max(...partidas.map(p => p.id)) + 1 : 1;
};

// 1. Registrar una nueva partida (POST /partidas)
router.post('/', (req, res) => {
    const { jugador } = req.body;

    if (!jugador || typeof jugador !== 'string' || jugador.trim() === '') {
        return res.status(400).json({ mensaje: "El nombre del jugador es obligatorio" });
    }

    const numeroSecreto = Math.floor(Math.random() * 10) + 1;

    const nuevaPartida = {
        id: generarId(),
        jugador: jugador.trim(),
        numeroSecreto,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    };

    partidas.push(nuevaPartida);
    res.status(201).json(nuevaPartida);
});

// 2. Consultar todas las partidas (GET /partidas)
router.get('/', (req, res) => {
    res.json(partidas);
});

// 3. Adivinar número (POST /partidas/:id/adivinar)
router.post('/:id/adivinar', (req, res) => {
    const id = parseInt(req.params.id);
    const partida = partidas.find(p => p.id === id);

    if (!partida) {
        return res.status(404).json({ mensaje: "Partida no encontrada" });
    }

    if (partida.estado === "FINALIZADA") {
        return res.status(400).json({ mensaje: "No se permite jugar en partidas finalizadas" });
    }

    const { numero } = req.body;
    if (typeof numero !== 'number' || numero < 1 || numero > 10) {
        return res.status(400).json({ mensaje: "Debes enviar un número entre 1 y 10" });
    }

    partida.intentos++;

    if (numero < partida.numeroSecreto) {
        return res.json({
            mensaje: "El número secreto es mayor",
            intentos: partida.intentos,
            estado: partida.estado
        });
    }

    if (numero > partida.numeroSecreto) {
        return res.json({
            mensaje: "El número secreto es menor",
            intentos: partida.intentos,
            estado: partida.estado
        });
    }

    // Si acierta
    partida.estado = "FINALIZADA";
    partida.ganado = true;

    res.json({
        mensaje: "¡Felicidades! Adivinaste el número secreto",
        partida
    });
});

export default router;