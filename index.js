import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(cors());
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Servir front
app.use(express.static(path.join(__dirname, 'public')));

// Tus rutas de API aquí
// app.get('/empleados', ...)

app.listen(3001, () => console.log("Servidor corriendo en http://localhost:3001"));
