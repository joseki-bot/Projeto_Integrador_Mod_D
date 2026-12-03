import "dotenv/config";

const ConfigBanco = {
  dialect: process.env.DB_DIALECT,
  host: process.env.DB_HOST,
  username: process.env.DB_USUARIO,
  password: process.env.DB_SENHA,
  database: process.env.DB_DATABASE,
  port: Number(process.env.DB_PORTA),

  define: {
    timestamps: true,
    underscored: true,
  },
};

export default ConfigBanco;
