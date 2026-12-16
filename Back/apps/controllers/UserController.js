import Receitas from "../models/Receitas.js";

class ReceitasController {
  async create(req, res) {
    try {
      const receita = await Receitas.create(req.body);

      return res.status(201).json({
        mensagem: "Receita cadastrada com sucesso!",
        receita,
      });
    } catch (erro) {
      return res.status(400).json({
        mensagem: "Erro ao cadastrar receita.",
        erro: erro.message,
      });
    }
  }
}

export default new ReceitasController();
