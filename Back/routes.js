import { Router } from "express";
import ReceitasController from "./apps/controllers/UserController.js";
/*=========================================================================*/

/*=========================================================================*/
const rotas = Router();

rotas.get("/", (req, res) => {
  return res.json({
    mensagem: "API conectada!",
  });
});

rotas.post("/receita", ReceitasController.create);
/*=========================================================================*/

export default rotas;
