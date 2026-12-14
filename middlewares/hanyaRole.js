const { errorHttp } = require('./errorHandler');

// Dipasang SETELAH verifyToken, karena membaca req.user.
function hanyaRole(...roleDiizinkan) {
  return (req, res, next) => {
    if (!req.user || !roleDiizinkan.includes(req.user.role)) {
      return next(errorHttp(403, 'Akses ditolak: peran Anda tidak diizinkan'));
    }
    next();
  };
}

module.exports = hanyaRole;