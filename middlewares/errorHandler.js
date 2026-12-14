function errorHttp(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function notFoundHandler(req, res) {
  res.status(404).json({
    status: 'error',
    message: 'Endpoint tidak ditemukan',
    data: null,
  });
}

function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ status: 'error', message: 'Format JSON tidak valid', data: null });
  }

  // Kesalahan input dari Mongoose dibalas 400, bukan 500
  if (err.name === 'ValidationError') {
    const pesan = Object.values(err.errors).map((e) => e.message).join(', ');
    return res.status(400).json({ status: 'error', message: pesan, data: null });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ status: 'error', message: `Nilai '${err.value}' tidak valid untuk ${err.path}`, data: null });
  }
  if (err.code === 11000) {
    const kolom = Object.keys(err.keyPattern || {}).join(', ') || 'data';
    return res.status(409).json({ status: 'error', message: `${kolom} sudah dipakai`, data: null });
  }

  const status = err.status || 500;

  if (status === 500) {
    console.error(err.stack);
    return res.status(500).json({ status: 'error', message: 'Terjadi kesalahan pada server', data: null });
  }

  res.status(status).json({ status: 'error', message: err.message, data: null });
}

module.exports = { errorHttp, notFoundHandler, errorHandler };
