import express from 'express';
import cors from 'cors';
import tareaService from './service/TareaService.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/tareas', tareaService);

export default app;