"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("receitas", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },

      nome_receita: {
        allowNull: false,
        type: Sequelize.STRING,
      },

      onde_foi_pega: {
        allowNull: false,
        type: Sequelize.STRING,
      },

      nome_chef: {
        type: Sequelize.STRING,
      },

      descricao: {
        type: Sequelize.TEXT,
      },

      quantidade_ingredientes: {
        allowNull: false,
        type: Sequelize.INTEGER,
      },

      dados_receita: {
        allowNull: false,
        type: Sequelize.TEXT,
      },

      data_criacao: {
        allowNull: false,
        type: Sequelize.DATEONLY,
      },

      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
      },

      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("receitas");
  },
};
