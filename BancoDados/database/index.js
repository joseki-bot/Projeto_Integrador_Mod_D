import { Sequelize } from "sequelize";
import ConfigBanco from "../configs/db.js";
import Receitas from "../apps/models/Receitas.js";

const modelos = [Receitas];

class BancoDados {
  constructor() {
    this.init();
  }

  init() {
    this.connection = new Sequelize(ConfigBanco);
    modelos.map((modelo) => modelo.init(this.connection));
  }
}

export default new BancoDados();
