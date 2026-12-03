import { Model, DataTypes } from "sequelize";

class Receitas extends Model {
  static init(sequelize) {
    super.init(
      {
        nome_receita: DataTypes.STRING,
        onde_foi_pega: DataTypes.STRING,
        nome_chef: DataTypes.STRING,
        descricao: DataTypes.TEXT,
        quantidade_ingredientes: DataTypes.INTEGER,
        data_criacao: DataTypes.DATEONLY,
      },
      {
        sequelize,
        tableName: "receitas",
      },
    );

    return this;
  }
}

export default Receitas;
