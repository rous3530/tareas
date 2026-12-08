import express from 'express';
import cors from 'cors';
import partidaService from './service/PartidaService.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/partidas', partidaService);

export default app;