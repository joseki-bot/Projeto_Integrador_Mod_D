import { Model, DataTypes } from "sequelize";

class Receitas extends Model {
  static init(sequelize) {
    super.init(
      {
        nome_receita: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        onde_foi_pega: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        nome_chef: DataTypes.STRING,

        descricao: DataTypes.TEXT,
        
        quantidade_ingredientes: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },

        dados_receita: {
          type: DataTypes.TEXT,
          allowNull: false,
        },

        data_criacao: {
          type: DataTypes.DATEONLY,
          allowNull: false,
        },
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
