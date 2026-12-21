const bcrypt = require('bcrypt');
const { User, RefreshToken } = require('../models');
const {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  hashToken,
  getRefreshTokenExpiryDate
} = require('../utils/token');

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email dan kata sandi wajib diisi' });
    }

    const user = await User.findOne({
      where: { email: email.trim().toLowerCase() }
    });

    if (!user) {
      return res.status(401).json({ message: 'Email atau kata sandi salah' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Email atau kata sandi salah' });
    }

    const accessToken = signAccessToken(user);
    const refreshToken = signRefreshToken(user);

    await RefreshToken.create({
      user_id: user.id,
      token_hash: hashToken(refreshToken),
      expires_at: getRefreshTokenExpiryDate()
    });

    return res.status(200).json({
      message: 'Login berhasil',
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    return next(err);
  }
}

async function refresh(req, res, next) {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(400).json({ message: 'Refresh token wajib disertakan' });
    }

    let payload;
    try {
      payload = verifyRefreshToken(refreshToken);
    } catch {
      return res.status(401).json({ message: 'Refresh token tidak valid atau kedaluwarsa' });
    }

    const storedToken = await RefreshToken.findOne({
      where: { token_hash: hashToken(refreshToken) }
    });

    if (!storedToken) {
      return res.status(401).json({ message: 'Sesi refresh token tidak ditemukan' });
    }

    if (storedToken.revoked_at || new Date(storedToken.expires_at) <= new Date()) {
      return res.status(401).json({ message: 'Refresh token sudah dicabut atau kedaluwarsa' });
    }

    const user = await User.findByPk(payload.sub, {
      attributes: ['id', 'name', 'email', 'role']
    });

    if (!user) {
      return res.status(401).json({ message: 'Pengguna tidak ditemukan' });
    }

    const accessToken = signAccessToken(user);
    return res.status(200).json({ accessToken });
  } catch (err) {
    return next(err);
  }
}

async function logout(req, res, next) {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(400).json({ message: 'Refresh token wajib disertakan' });
    }

    await RefreshToken.update(
      { revoked_at: new Date() },
      {
        where: {
          token_hash: hashToken(refreshToken),
          revoked_at: null
        }
      }
    );

    return res.status(200).json({ message: 'Logout berhasil' });
  } catch (err) {
    return next(err);
  }
}

module.exports = { login, refresh, logout };