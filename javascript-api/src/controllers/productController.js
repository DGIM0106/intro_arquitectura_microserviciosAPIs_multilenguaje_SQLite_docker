const productService = require("../services/productService");

function health(req, res) {
  return res.status(200).json({ status: "ok", service: "products-api" });
}

function create(req, res) {
  const { nombre, precio } = req.body;
  if (!nombre || precio === undefined) {
    return res.status(400).json({ error: "nombre y precio son requeridos" });
  }
  productService
    .createProduct(req.body)
    .then((product) => res.status(201).json(product))
    .catch((err) => res.status(500).json({ error: err.message }));
}

function findAll(req, res) {
  productService
    .getAllProducts()
    .then((products) => res.status(200).json(products))
    .catch((err) => res.status(500).json({ error: err.message }));
}

function findById(req, res) {
  productService
    .getProductById(req.params.id)
    .then((product) => {
      if (!product) {
        return res.status(404).json({ error: "Producto no encontrado" });
      }
      return res.status(200).json(product);
    })
    .catch((err) => res.status(500).json({ error: err.message }));
}

function update(req, res) {
  productService
    .updateProduct(req.params.id, req.body)
    .then((product) => {
      if (!product) {
        return res.status(404).json({ error: "Producto no encontrado" });
      }
      return res.status(200).json(product);
    })
    .catch((err) => res.status(500).json({ error: err.message }));
}

function remove(req, res) {
  productService
    .deleteProduct(req.params.id)
    .then((deleted) => {
      if (!deleted) {
        return res.status(404).json({ error: "Producto no encontrado" });
      }
      return res.status(200).json({ message: "Producto eliminado", id: Number(req.params.id) });
    })
    .catch((err) => res.status(500).json({ error: err.message }));
}

module.exports = {
  health,
  create,
  findAll,
  findById,
  update,
  remove,
};
