const { Op } = require('sequelize');
const { GarmentModel } = require('../models');

// GET /api/garment-models?search=...&category=...
async function getGarmentModels(req, res, next) {
  try {
    const search = (req.query.search || '').trim();
    const category = (req.query.category || '').trim();
    const where = {};

    if (search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } }
      ];
    }
    if (category) {
      where.category = { [Op.iLike]: category };
    }

    const models = await GarmentModel.findAll({
      where,
      order: [['created_at', 'DESC']]
    });

    return res.status(200).json({ data: models });
  } catch (err) {
    return next(err);
  }
}

// POST /api/garment-models (admin)
async function createGarmentModel(req, res, next) {
  try {
    const { name, category, base_price, description, image_url } = req.body;
    if (!name || !category || base_price === undefined) {
      return res.status(400).json({ message: 'Nama, kategori, dan harga dasar wajib diisi' });
    }

    const numericPrice = Number(base_price);
    if (Number.isNaN(numericPrice) || numericPrice <= 0) {
      return res.status(400).json({ message: 'Harga dasar harus berupa angka lebih dari 0' });
    }

    const model = await GarmentModel.create({
      name: name.trim(),
      category: category.trim(),
      base_price: numericPrice,
      description: description ? description.trim() : null,
      image_url: image_url ? image_url.trim() : null
    });

    return res.status(201).json({
      message: 'Model pakaian berhasil ditambahkan',
      data: model
    });
  } catch (err) {
    return next(err);
  }
}

// PUT /api/garment-models/:id (admin)
async function updateGarmentModel(req, res, next) {
  try {
    const { id } = req.params;
    const { name, category, base_price, description, image_url } = req.body;

    const model = await GarmentModel.findByPk(id);
    if (!model) {
      return res.status(404).json({ message: 'Model pakaian tidak ditemukan' });
    }

    const updates = {};
    if (name !== undefined) updates.name = name.trim();
    if (category !== undefined) updates.category = category.trim();
    if (base_price !== undefined) {
      const numericPrice = Number(base_price);
      if (Number.isNaN(numericPrice) || numericPrice <= 0) {
        return res.status(400).json({ message: 'Harga dasar harus berupa angka lebih dari 0' });
      }
      updates.base_price = numericPrice;
    }
    if (description !== undefined) updates.description = description ? description.trim() : null;
    if (image_url !== undefined) updates.image_url = image_url ? image_url.trim() : null;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'Tidak ada data yang diperbarui' });
    }

    await model.update(updates);

    return res.status(200).json({
      message: 'Model pakaian berhasil diperbarui',
      data: model
    });
  } catch (err) {
    return next(err);
  }
}

// DELETE /api/garment-models/:id (admin)
async function deleteGarmentModel(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = await GarmentModel.destroy({ where: { id } });

    if (!deleted) {
      return res.status(404).json({ message: 'Model pakaian tidak ditemukan' });
    }

    return res.status(200).json({ message: 'Model pakaian berhasil dihapus' });
  } catch (err) {
    if (err.name === 'SequelizeForeignKeyConstraintError') {
      return res.status(409).json({
        message: 'Model pakaian tidak dapat dihapus karena masih digunakan pada data pesanan'
      });
    }
    return next(err);
  }
}

module.exports = {
  getGarmentModels,
  createGarmentModel,
  updateGarmentModel,
  deleteGarmentModel
};