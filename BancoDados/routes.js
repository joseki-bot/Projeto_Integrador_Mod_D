import "dotenv/config";
import { Sequelize } from "sequelize";

const banco = new Sequelize(
  process.env.DB_DATABASE,
  process.env.DB_USUARIO,
  process.env.DB_SENHA,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORTA),
    dialect: "mysql",
    logging: false,
  },
);

export default banco;
