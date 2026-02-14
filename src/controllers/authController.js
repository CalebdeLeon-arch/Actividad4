const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { JWT_SECRET } = require('../config/env');

async function register(req, res) {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Validación fallida', detalle: 'Se requiere username y password.' });
  }

  const exists = await User.findOne({ username });
  if (exists) {
    return res.status(409).json({ error: 'El usuario ya existe' });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ username, passwordHash });

  return res.status(201).json({ message: 'Usuario registrado correctamente', user: { id: user._id, username: user.username } });
}

async function login(req, res) {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Validación fallida', detalle: 'Se requiere username y password.' });
  }

  const user = await User.findOne({ username });
  if (!user) return res.status(401).json({ error: 'Credenciales inválidas' });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: 'Credenciales inválidas' });

  const token = jwt.sign({ id: user._id.toString(), username: user.username }, JWT_SECRET, { expiresIn: '1h' });
  return res.json({ message: 'Login exitoso', token });
}

module.exports = { register, login };
