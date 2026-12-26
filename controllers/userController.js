const bcrypt = require('bcrypt');
const { Op } = require('sequelize');
const { User } = require('../models');
const { validateName, validateEmail } = require('../utils/validators');

// GET /api/users?search=...
async function getUsers(req, res, next) {
  try {
    const search = (req.query.search || '').trim();
    const where = search
      ? {
          [Op.or]: [
            { name: { [Op.iLike]: `%${search}%` } },
            { email: { [Op.iLike]: `%${search}%` } },
            { role: { [Op.iLike]: `%${search}%` } }
          ]
        }
      : {};

    const users = await User.findAll({
      where,
      attributes: ['id', 'name', 'email', 'role', 'created_at', 'updated_at'],
      order: [['created_at', 'DESC']]
    });

    return res.status(200).json({ data: users });
  } catch (err) {
    return next(err);
  }
}

// POST /api/users (khusus admin)
async function createUser(req, res, next) {
  try {
    const { name, email, password, role } = req.body;

    const nameError = validateName(name, 'Nama pengguna');
    if (nameError) return res.status(400).json({ message: nameError });

    const emailError = validateEmail(email);
    if (emailError) return res.status(400).json({ message: emailError });

    if (typeof password !== 'string' || password.length < 6) {
      return res.status(400).json({ message: 'Kata sandi minimal 6 karakter' });
    }

    const userRole = role === undefined ? 'tailor' : String(role).trim();
    if (!['admin', 'tailor'].includes(userRole)) {
      return res.status(400).json({ message: 'Role harus admin atau tailor' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password_hash: passwordHash,
      role: userRole
    });

    return res.status(201).json({
      message: 'Akun karyawan berhasil dibuat',
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        created_at: user.created_at,
        updated_at: user.updated_at
      }
    });
  } catch (err) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ message: 'Email sudah terdaftar' });
    }
    return next(err);
  }
}

// PUT /api/users/:id (khusus admin)
async function updateUser(req, res, next) {
  try {
    const { id } = req.params;
    const { name, email, password, role } = req.body;

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: 'Pengguna tidak ditemukan' });
    }

    const updates = {};

    if (name !== undefined) {
      const nameError = validateName(name, 'Nama pengguna');
      if (nameError) return res.status(400).json({ message: nameError });
      updates.name = name.trim();
    }

    if (email !== undefined) {
      const emailError = validateEmail(email);
      if (emailError) return res.status(400).json({ message: emailError });
      updates.email = email.trim().toLowerCase();
    }

    if (role !== undefined) {
      const userRole = String(role).trim();
      if (!['admin', 'tailor'].includes(userRole)) {
        return res.status(400).json({ message: 'Role harus admin atau tailor' });
      }
      updates.role = userRole;
    }

    if (password !== undefined && password !== '') {
      if (typeof password !== 'string' || password.length < 6) {
        return res.status(400).json({ message: 'Kata sandi minimal 6 karakter' });
      }
      updates.password_hash = await bcrypt.hash(password, 10);
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'Tidak ada data yang diperbarui' });
    }

    await user.update(updates);

    return res.status(200).json({
      message: 'Data pengguna berhasil diperbarui',
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        created_at: user.created_at,
        updated_at: user.updated_at
      }
    });
  } catch (err) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ message: 'Email sudah digunakan pengguna lain' });
    }
    return next(err);
  }
}

// DELETE /api/users/:id (khusus admin)
async function deleteUser(req, res, next) {
  try {
    const { id } = req.params;

    if (req.user?.id === id) {
      return res.status(400).json({ message: 'Tidak dapat menghapus akun sendiri yang sedang aktif' });
    }

    const deleted = await User.destroy({ where: { id } });
    if (!deleted) {
      return res.status(404).json({ message: 'Pengguna tidak ditemukan' });
    }

    return res.status(200).json({ message: 'Akun pengguna berhasil dihapus' });
  } catch (err) {
    return next(err);
  }
}

module.exports = { getUsers, createUser, updateUser, deleteUser };