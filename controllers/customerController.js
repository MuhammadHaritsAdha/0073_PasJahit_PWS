const { Op } = require('sequelize');
const { Customer } = require('../models');

// GET /api/customers?search=...
async function getCustomers(req, res, next) {
  try {
    const search = (req.query.search || '').trim();
    const where = search
      ? {
          [Op.or]: [
            { name: { [Op.iLike]: `%${search}%` } },
            { phone: { [Op.iLike]: `%${search}%` } }
          ]
        }
      : {};

    const customers = await Customer.findAll({
      where,
      order: [['created_at', 'DESC']]
    });

    return res.status(200).json({ data: customers });
  } catch (err) {
    return next(err);
  }
}

// POST /api/customers
async function createCustomer(req, res, next) {
  try {
    const { name, phone, address } = req.body;
    if (!name || !phone) {
      return res.status(400).json({ message: 'Nama dan nomor HP wajib diisi' });
    }

    const customer = await Customer.create({
      name: name.trim(),
      phone: phone.trim(),
      address: address ? address.trim() : null
    });

    return res.status(201).json({
      message: 'Pelanggan berhasil ditambahkan',
      data: customer
    });
  } catch (err) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ message: 'Nomor HP pelanggan sudah terdaftar' });
    }
    return next(err);
  }
}

// PUT /api/customers/:id
async function updateCustomer(req, res, next) {
  try {
    const { id } = req.params;
    const { name, phone, address } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ message: 'Nama dan nomor HP wajib diisi' });
    }

    const customer = await Customer.findByPk(id);
    if (!customer) {
      return res.status(404).json({ message: 'Pelanggan tidak ditemukan' });
    }

    await customer.update({
      name: name.trim(),
      phone: phone.trim(),
      address: address ? address.trim() : null
    });

    return res.status(200).json({
      message: 'Data pelanggan berhasil diperbarui',
      data: customer
    });
  } catch (err) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ message: 'Nomor HP sudah digunakan pelanggan lain' });
    }
    return next(err);
  }
}

// DELETE /api/customers/:id
async function deleteCustomer(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = await Customer.destroy({ where: { id } });

    if (!deleted) {
      return res.status(404).json({ message: 'Pelanggan tidak ditemukan' });
    }

    return res.status(200).json({ message: 'Data pelanggan berhasil dihapus' });
  } catch (err) {
    if (err.name === 'SequelizeForeignKeyConstraintError') {
      return res.status(409).json({
        message: 'Pelanggan tidak dapat dihapus karena masih memiliki data pesanan'
      });
    }
    return next(err);
  }
}

module.exports = { getCustomers, createCustomer, updateCustomer, deleteCustomer };