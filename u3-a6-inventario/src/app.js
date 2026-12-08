import express from 'express';
import cors from 'cors';
import inventarioService from './service/InventarioService.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/inventario', inventarioService);

export default app;