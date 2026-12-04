import { Router } from "express";

const rotas = Router();

rotas.get("/", (req, res) => {
  return res.json({
    mensagem: "API conectada!",
  });
});

export default rotas;
