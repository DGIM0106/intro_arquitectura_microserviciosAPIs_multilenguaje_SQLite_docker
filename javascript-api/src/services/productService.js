const productRepository = require("../repositories/productRepository");

function createProduct(data) {
  return productRepository.create({
    nombre: data.nombre,
    precio: data.precio,
    descripcion: data.descripcion || "",
    stock: data.stock ?? 0,
  });
}

function getAllProducts() {
  return productRepository.findAll();
}

function getProductById(id) {
  return productRepository.findById(id);
}

function updateProduct(id, data) {
  return productRepository.findById(id).then((product) => {
    if (!product) {
      return null;
    }
    return productRepository.update(product, {
      nombre: data.nombre !== undefined ? data.nombre : product.nombre,
      precio: data.precio !== undefined ? data.precio : product.precio,
      descripcion: data.descripcion !== undefined ? data.descripcion : product.descripcion,
      stock: data.stock !== undefined ? data.stock : product.stock,
    });
  });
}

function deleteProduct(id) {
  return productRepository.findById(id).then((product) => {
    if (!product) {
      return false;
    }
    return productRepository.remove(product).then(() => true);
  });
}

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
