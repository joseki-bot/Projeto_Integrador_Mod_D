import "dotenv/config";
import "./database/index.js";

import express from "express";
import rotas from "./routes.js";

const app = express();

app.use(express.json());
app.use(rotas);

const PORTA = process.env.PORT || 3001;

app.listen(PORTA, () => {
    console.log(`Servidor rodando na porta ${PORTA}`);
});
