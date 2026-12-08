import { Router } from 'express';

const router = Router();

let partidas = [];
let contadorId = 1;

// 1. Iniciar partida (POST /partidas)
router.post('/', (req, res) => {
    const { jugador, maxIntentos = 5 } = req.body;

    if (!jugador || typeof jugador !== 'string' || jugador.trim() === '') {
        return res.status(400).json({ mensaje: "El nombre del jugador es obligatorio" });
    }

    const numeroSecreto = Math.floor(Math.random() * 100) + 1;

    const nuevaPartida = {
        id: contadorId++,
        jugador: jugador.trim(),
        numeroSecreto,
        intentosRestantes: maxIntentos,
        estado: "EN_CURSO",
        historial: []
    };

    partidas.push(nuevaPartida);

    // No exponemos el numeroSecreto al crear la partida
    const { numeroSecreto: _, ...partidaPublica } = nuevaPartida;
    res.status(201).json(partidaPublica);
});

// 2. Consultar estado de partida (GET /partidas/:id)
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const partida = partidas.find(p => p.id === id);

    if (!partida) {
        return res.status(404).json({ mensaje: "Partida no encontrada" });
    }

    const { numeroSecreto, ...partidaPublica } = partida;
    if (partida.estado !== "EN_CURSO") {
        partidaPublica.numeroSecreto = numeroSecreto;
    }
    res.json(partidaPublica);
});

// 3. Realizar un intento (POST /partidas/:id/intentos)
router.post('/:id/intentos', (req, res) => {
    const id = parseInt(req.params.id);
    const partida = partidas.find(p => p.id === id);

    if (!partida) {
        return res.status(404).json({ mensaje: "Partida no encontrada" });
    }

    if (partida.estado !== "EN_CURSO") {
        return res.status(400).json({ mensaje: `La partida ya terminó (${partida.estado})` });
    }

    const { numero } = req.body;
    if (typeof numero !== 'number' || numero < 1 || numero > 100) {
        return res.status(400).json({ mensaje: "Debes enviar un número entre 1 y 100" });
    }

    partida.intentosRestantes--;
    let pista = "";

    if (numero === partida.numeroSecreto) {
        partida.estado = "GANADA";
        pista = "¡Correcto! Adivinaste el número.";
    } else if (partida.intentosRestantes <= 0) {
        partida.estado = "PERDIDA";
        pista = `Sin intentos. El número era ${partida.numeroSecreto}.`;
    } else {
        pista = numero < partida.numeroSecreto ? "El número secreto es MAYOR" : "El número secreto es MENOR";
    }

    partida.historial.push({ intento: numero, resultado: pista });

    res.json({
        pista,
        estado: partida.estado,
        intentosRestantes: partida.intentosRestantes
    });
});

export default router;