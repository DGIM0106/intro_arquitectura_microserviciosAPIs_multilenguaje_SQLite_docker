const fs = require("fs");
const path = require("path");
const { Sequelize } = require("sequelize");

let sequelize;

if (process.env.DATABASE_URL) {
  sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: "postgres",
    logging: false,
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
  });
} else {
  const dbPath = process.env.DB_PATH || "/app/data/products.db";
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });

  sequelize = new Sequelize({
    dialect: "sqlite",
    storage: dbPath,
    logging: false,
  });
}

module.exports = sequelize;
