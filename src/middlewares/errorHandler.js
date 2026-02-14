function notFound(req, res, next) {
  res.status(404).json({ error: 'Ruta no encontrada' });
}

function errorHandler(err, req, res, next) {
  // eslint-disable-next-line no-console
  console.error('ERROR:', err);

  const status = err.statusCode || 500;
  res.status(status).json({
    error: status === 500 ? 'Error interno del servidor' : err.message,
    detalle: status === 500 ? err.message : undefined,
  });
}

module.exports = { notFound, errorHandler };
