const { Op } = require('sequelize');
const { Order, Customer, GarmentModel, User, Fitting } = require('../models');

// GET /api/orders?search=...&status=...
async function getOrders(req, res, next) {
  try {
    const search = (req.query.search || '').trim();
    const status = (req.query.status || '').trim();
    const where = {};

    if (status) {
      where.status = { [Op.iLike]: status };
    }

    const orders = await Order.findAll({
      where,
      include: [
        { model: Customer, as: 'customer', attributes: ['id', 'name', 'phone'] },
        { model: GarmentModel, as: 'garmentModel', attributes: ['id', 'name', 'category', 'base_price'] },
        { model: User, as: 'tailor', attributes: ['id', 'name', 'role'] },
        { model: Fitting, as: 'fittings', attributes: ['id', 'fitting_date', 'status', 'notes'] }
      ],
      order: [['created_at', 'DESC']]
    });

    const filtered = search
      ? orders.filter((order) => {
          const q = search.toLowerCase();
          return (
            order.customer?.name?.toLowerCase().includes(q) ||
            order.garmentModel?.name?.toLowerCase().includes(q) ||
            order.status?.toLowerCase().includes(q)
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

    const model = await GarmentModel.findByPk(model_id);
    if (!model) {
      return res.status(404).json({ message: 'Model pakaian tidak ditemukan' });
    }

    const customer = await Customer.findByPk(customer_id);
    if (!customer) {
      return res.status(404).json({ message: 'Pelanggan tidak ditemukan' });
    }

    const finalPrice = price !== undefined ? Number(price) : Number(model.base_price);
    if (Number.isNaN(finalPrice) || finalPrice <= 0) {
      return res.status(400).json({ message: 'Harga pesanan harus berupa angka lebih dari 0' });
    }

    const order = await Order.create({
      user_id: req.user.id,
      customer_id,
      model_id,
      chest: chest ?? null,
      waist: waist ?? null,
      hip: hip ?? null,
      shoulder: shoulder ?? null,
      length: length ?? null,
      price: finalPrice,
      due_date: due_date || null,
      status: status ? status.trim() : 'Proses',
      notes: notes ? notes.trim() : null
    });

    return res.status(201).json({
      message: 'Pesanan berhasil dibuat',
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
    const {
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

    const order = await Order.findByPk(id);
    if (!order) {
      return res.status(404).json({ message: 'Pesanan tidak ditemukan' });
    }

    const updates = {};
    if (chest !== undefined) updates.chest = chest;
    if (waist !== undefined) updates.waist = waist;
    if (hip !== undefined) updates.hip = hip;
    if (shoulder !== undefined) updates.shoulder = shoulder;
    if (length !== undefined) updates.length = length;
    if (due_date !== undefined) updates.due_date = due_date || null;
    if (status !== undefined) updates.status = status.trim();
    if (notes !== undefined) updates.notes = notes ? notes.trim() : null;

    // Pembatasan SRS: hanya admin yang boleh mengubah price
    if (price !== undefined) {
      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Hanya admin yang diizinkan mengubah harga pesanan' });
      }
      const numericPrice = Number(price);
      if (Number.isNaN(numericPrice) || numericPrice <= 0) {
        return res.status(400).json({ message: 'Harga pesanan harus berupa angka lebih dari 0' });
      }
      updates.price = numericPrice;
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