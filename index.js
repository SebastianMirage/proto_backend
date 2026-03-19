import express from 'express';
import dotenv from 'dotenv';
import conectarDB from './config/db.js';
import registrar from './controllers/clienteController.js';

const app = express();
app.use(express.json());

dotenv.config(); // Variables de entorno disponibles globalmente

conectarDB();

app.post('/', registrar);

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Servidor funcionando en el puerto ${PORT}`);
});