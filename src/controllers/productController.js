const Product = require('../models/Product');

function validateProductPayload(body, { partial = false } = {}) {
  const { nombre, precio, stock } = body;

  if (!partial) {
    if (!nombre || precio === undefined || stock === undefined) {
      return "Se requiere 'nombre', 'precio' y 'stock'.";
    }
  } else {
    if (nombre === undefined && precio === undefined && stock === undefined && body.descripcion === undefined && body.categoria === undefined) {
      return 'Envía al menos un campo para actualizar.';
    }
  }
  
  if (precio !== undefined && (typeof precio !== 'number' || Number.isNaN(precio) || precio < 0)) {
    return "'precio' debe ser un número >= 0.";
  }
  if (stock !== undefined && (!Number.isInteger(stock) || stock < 0)) {
    return "'stock' debe ser un entero >= 0.";
  }

  return null;
}

async function list(req, res) {
  const productos = await Product.find({ creadoPor: req.user.id }).sort({ createdAt: -1 });
  return res.json(productos);
}

async function getById(req, res) {
  const { id } = req.params;
  const producto = await Product.findOne({ _id: id, creadoPor: req.user.id });
  if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
  return res.json(producto);
}

async function create(req, res) {
  const error = validateProductPayload(req.body, { partial: false });
  if (error) return res.status(400).json({ error: 'Validación fallida', detalle: error });

  const { nombre, descripcion = '', precio, stock, categoria = '' } = req.body;

  const producto = await Product.create({
    nombre,
    descripcion,
    precio,
    stock,
    categoria,
    creadoPor: req.user.id,
  });

  return res.status(201).json(producto);
}

async function update(req, res) {
  const { id } = req.params;
  const error = validateProductPayload(req.body, { partial: true });
  if (error) return res.status(400).json({ error: 'Validación fallida', detalle: error });

  const updates = {};
  ['nombre', 'descripcion', 'precio', 'stock', 'categoria'].forEach((k) => {
    if (req.body[k] !== undefined) updates[k] = req.body[k];
  });

  const producto = await Product.findOneAndUpdate(
    { _id: id, creadoPor: req.user.id },
    { $set: updates },
    { new: true }
  );

  if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
  return res.json(producto);
}

async function remove(req, res) {
  const { id } = req.params;
  const deleted = await Product.findOneAndDelete({ _id: id, creadoPor: req.user.id });
  if (!deleted) return res.status(404).json({ error: 'Producto no encontrado' });
  return res.json({ message: 'Producto eliminado', deleted });
}

module.exports = { list, getById, create, update, remove };
