const { Fitting, Order, Customer, GarmentModel } = require('../models');

// GET /api/fittings?search=...&status=...
async function getFittings(req, res, next) {
  try {
    const search = (req.query.search || '').trim();
    const status = (req.query.status || '').trim();
    const where = {};

    if (status) where.status = status;

    const fittings = await Fitting.findAll({
      where,
      include: [
        {
          model: Order,
          as: 'order',
          attributes: ['id', 'status', 'due_date'],
          include: [
            { model: Customer, as: 'customer', attributes: ['id', 'name', 'phone'] },
            { model: GarmentModel, as: 'garmentModel', attributes: ['id', 'name', 'category'] }
          ]
        }
      ],
      order: [['fitting_date', 'ASC']]
    });

    const filtered = search
      ? fittings.filter((item) => {
          const q = search.toLowerCase();
          return (
            item.order?.customer?.name?.toLowerCase().includes(q) ||
            item.order?.garmentModel?.name?.toLowerCase().includes(q) ||
            item.notes?.toLowerCase().includes(q) ||
            item.status?.toLowerCase().includes(q)
          );
        })
      : fittings;

    return res.status(200).json({ data: filtered });
  } catch (err) {
    return next(err);
  }
}

// POST /api/fittings
async function createFitting(req, res, next) {
  try {
    const { order_id, fitting_date, status, notes } = req.body;
    if (!order_id || !fitting_date) {
      return res.status(400).json({ message: 'order_id dan fitting_date wajib diisi' });
    }

    if (Number.isNaN(Date.parse(fitting_date))) {
      return res.status(400).json({ message: 'Format tanggal fitting tidak valid' });
    }

    const order = await Order.findByPk(order_id);
    if (!order) {
      return res.status(404).json({ message: 'Pesanan tidak ditemukan' });
    }

    const count = await Fitting.count({ where: { order_id } });
    if (count >= 3) {
      return res.status(400).json({ message: 'Maksimal 3 jadwal fitting per pesanan' });
    }

    if (notes && String(notes).trim().length > 500) {
      return res.status(400).json({ message: 'Catatan maksimal 500 karakter' });
    }

    const fitting = await Fitting.create({
      order_id,
      fitting_date,
      status: status ? String(status).trim() : 'Terjadwal',
      notes: notes ? String(notes).trim() : null
    });

    return res.status(201).json({
      message: 'Jadwal fitting berhasil ditambahkan',
      data: fitting
    });
  } catch (err) {
    return next(err);
  }
}

// PUT /api/fittings/:id
async function updateFitting(req, res, next) {
  try {
    const { id } = req.params;
    const { fitting_date, status, notes } = req.body;

    const fitting = await Fitting.findByPk(id);
    if (!fitting) {
      return res.status(404).json({ message: 'Jadwal fitting tidak ditemukan' });
    }

    const updates = {};
    if (fitting_date !== undefined) {
      if (Number.isNaN(Date.parse(fitting_date))) {
        return res.status(400).json({ message: 'Format tanggal fitting tidak valid' });
      }
      updates.fitting_date = fitting_date;
    }
    if (status !== undefined) updates.status = String(status).trim();
    if (notes !== undefined) {
      if (notes && String(notes).trim().length > 500) {
        return res.status(400).json({ message: 'Catatan maksimal 500 karakter' });
      }
      updates.notes = notes ? String(notes).trim() : null;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'Tidak ada data yang diperbarui' });
    }

    await fitting.update(updates);

    return res.status(200).json({
      message: 'Jadwal fitting berhasil diperbarui',
      data: fitting
    });
  } catch (err) {
    return next(err);
  }
}

// DELETE /api/fittings/:id (admin)
async function deleteFitting(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = await Fitting.destroy({ where: { id } });

    if (!deleted) {
      return res.status(404).json({ message: 'Jadwal fitting tidak ditemukan' });
    }

    return res.status(200).json({ message: 'Jadwal fitting berhasil dihapus' });
  } catch (err) {
    return next(err);
  }
}

module.exports = { getFittings, createFitting, updateFitting, deleteFitting };