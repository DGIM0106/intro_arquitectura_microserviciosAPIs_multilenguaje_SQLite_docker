const app = require("./app");
const sequelize = require("./config/database");
require("./models/Product");

const PORT = process.env.PORT || 8003;

sequelize
  .sync()
  .then(() => {
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Products API escuchando en puerto ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Error iniciando base de datos SQLite:", err);
    process.exit(1);
  });
