const { Order, Customer, GarmentModel, User, Fitting } = require('../models');
const { validatePrice, validateMeasurement } = require('../utils/validators');

const MEASUREMENT_LABELS = {
  chest: 'Lingkar dada',
  waist: 'Lingkar pinggang',
  hip: 'Lingkar panggul',
  shoulder: 'Lebar bahu',
  length: 'Panjang pakaian'
};

// GET /api/orders?search=...&status=...
async function getOrders(req, res, next) {
  try {
    const search = (req.query.search || '').trim();
    const status = (req.query.status || '').trim();
    const where = {};

    if (status) where.status = status;

    const orders = await Order.findAll({
      where,
      include: [
        { model: Customer, as: 'customer', attributes: ['id', 'name', 'phone'] },
        { model: GarmentModel, as: 'garmentModel', attributes: ['id', 'name', 'category', 'base_price'] },
        { model: User, as: 'tailor', attributes: ['id', 'name', 'email'] },
        { model: Fitting, as: 'fittings' }
      ],
      order: [['created_at', 'DESC']]
    });

    const filtered = search
      ? orders.filter((item) => {
          const q = search.toLowerCase();
          return (
            item.customer?.name?.toLowerCase().includes(q) ||
            item.garmentModel?.name?.toLowerCase().includes(q) ||
            item.status?.toLowerCase().includes(q) ||
            item.notes?.toLowerCase().includes(q)
          );
        })
      : orders;

    return res.status(200).json({ data: filtered });
  } catch (err) {
    return next(err);
  }
}

// POST /api/orders
async function createOrder(req, res, next) {
  try {
    const {
      customer_id,
      model_id,
      chest,
      waist,
      hip,
      shoulder,
      length,
      price,
      due_date,
      status,
      notes
    } = req.body;

    if (!customer_id || !model_id) {
      return res.status(400).json({ message: 'customer_id dan model_id wajib diisi' });
    }

    const customer = await Customer.findByPk(customer_id);
    if (!customer) return res.status(404).json({ message: 'Pelanggan tidak ditemukan' });

    const garmentModel = await GarmentModel.findByPk(model_id);
    if (!garmentModel) return res.status(404).json({ message: 'Model pakaian tidak ditemukan' });

    const measurements = { chest, waist, hip, shoulder, length };
    for (const [key, val] of Object.entries(measurements)) {
      const errMsg = validateMeasurement(val, MEASUREMENT_LABELS[key]);
      if (errMsg) return res.status(400).json({ message: errMsg });
    }

    const priceError = validatePrice(price, 'Harga pesanan', 1000);
    if (priceError) return res.status(400).json({ message: priceError });

    if (notes && String(notes).trim().length > 500) {
      return res.status(400).json({ message: 'Catatan maksimal 500 karakter' });
    }

    const order = await Order.create({
      user_id: req.user?.id || null,
      customer_id,
      model_id,
      chest: Number(chest),
      waist: Number(waist),
      hip: Number(hip),
      shoulder: Number(shoulder),
      length: Number(length),
      price: Number(price),
      due_date: due_date || null,
      status: status ? String(status).trim() : 'Proses',
      notes: notes ? String(notes).trim() : null
    });

    return res.status(201).json({
      message: 'Pesanan berhasil ditambahkan',
      data: order
    });
  } catch (err) {
    return next(err);
  }
}

// PUT /api/orders/:id
async function updateOrder(req, res, next) {
  try {
    const { id } = req.params;
    const { chest, waist, hip, shoulder, length, price, due_date, status, notes } = req.body;

    const order = await Order.findByPk(id);
    if (!order) {
      return res.status(404).json({ message: 'Pesanan tidak ditemukan' });
    }

    const updates = {};
    const measurements = { chest, waist, hip, shoulder, length };
    for (const [key, val] of Object.entries(measurements)) {
      if (val !== undefined) {
        const errMsg = validateMeasurement(val, MEASUREMENT_LABELS[key]);
        if (errMsg) return res.status(400).json({ message: errMsg });
        updates[key] = Number(val);
      }
    }

    if (price !== undefined) {
      if (req.user?.role !== 'admin') {
        return res.status(403).json({ message: 'Hanya admin yang dapat mengubah harga pesanan' });
      }
      const priceError = validatePrice(price, 'Harga pesanan', 1000);
      if (priceError) return res.status(400).json({ message: priceError });
      updates.price = Number(price);
    }

    if (due_date !== undefined) updates.due_date = due_date || null;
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

    await order.update(updates);

    return res.status(200).json({
      message: 'Pesanan berhasil diperbarui',
      data: order
    });
  } catch (err) {
    return next(err);
  }
}

// DELETE /api/orders/:id (admin)
async function deleteOrder(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = await Order.destroy({ where: { id } });

    if (!deleted) {
      return res.status(404).json({ message: 'Pesanan tidak ditemukan' });
    }

    return res.status(200).json({ message: 'Pesanan berhasil dihapus' });
  } catch (err) {
    return next(err);
  }
}

module.exports = { getOrders, createOrder, updateOrder, deleteOrder };