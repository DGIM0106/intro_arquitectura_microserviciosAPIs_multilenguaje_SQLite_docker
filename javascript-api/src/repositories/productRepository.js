const Product = require("../models/Product");

function create(data) {
  return Product.create(data);
}

function findAll() {
  return Product.findAll();
}

function findById(id) {
  return Product.findByPk(id);
}

function update(product, data) {
  return product.update(data);
}

function remove(product) {
  return product.destroy();
}

module.exports = {
  create,
  findAll,
  findById,
  update,
  remove,
};
