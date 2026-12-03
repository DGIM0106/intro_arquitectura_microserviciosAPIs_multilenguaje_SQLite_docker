const fs = require("fs");
const path = require("path");
const { Sequelize } = require("sequelize");

const dbPath = process.env.DB_PATH || "/app/data/products.db";
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: dbPath,
  logging: false,
});

module.exports = sequelize;
