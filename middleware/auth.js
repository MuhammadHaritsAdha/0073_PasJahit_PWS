const { verifyAccessToken } = require('../utils/token');

function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Token autentikasi tidak ditemukan' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const payload = verifyAccessToken(token);
    req.user = {
      id: payload.sub,
      role: payload.role
    };
    return next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Access token sudah kedaluwarsa' });
    }
    return res.status(401).json({ message: 'Access token tidak valid' });
  }
}

function authorizeRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: 'Akses ditolak: peran Anda tidak memiliki izin untuk aksi ini'
      });
    }
    return next();
  };
}

module.exports = {
  authenticateToken,
  authorizeRoles
};