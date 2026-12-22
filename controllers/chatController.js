const { Customer, GarmentModel, Order, Fitting } = require('../models');

async function handleChat(req, res, next) {
  try {
    const rawMessage = (req.body?.message || '').toString().trim();
    if (!rawMessage) {
      return res.status(400).json({ message: 'Pesan tidak boleh kosong' });
    }

    const msg = rawMessage.toLowerCase();
    let reply = '';

    // 1. Cek ringkasan data dari database
    if (msg.includes('katalog') || msg.includes('model')) {
      const models = await GarmentModel.findAll({
        attributes: ['name', 'category', 'base_price'],
        limit: 5,
        order: [['created_at', 'DESC']]
      });
      if (models.length === 0) {
        reply = 'Saat ini belum ada model pakaian di katalog PasJahit.';
      } else {
        const list = models
          .map((m) => `- ${m.name} (${m.category}) — Rp ${Number(m.base_price).toLocaleString('id-ID')}`)
          .join('\n');
        reply = `Berikut beberapa model pakaian terbaru di katalog PasJahit:\n${list}`;
      }
    } else if (msg.includes('pesanan') || msg.includes('order') || msg.includes('ringkasan') || msg.includes('statistik')) {
      const [totalCustomers, totalModels, totalOrders, totalFittings] = await Promise.all([
        Customer.count(),
        GarmentModel.count(),
        Order.count(),
        Fitting.count()
      ]);
      reply =
        `Ringkasan data PasJahit saat ini:\n` +
        `- Pelanggan: ${totalCustomers}\n` +
        `- Katalog Model: ${totalModels}\n` +
        `- Pesanan: ${totalOrders}\n` +
        `- Jadwal Fitting: ${totalFittings}`;
    } else if (msg.includes('fitting') || msg.includes('jadwal')) {
      const totalScheduled = await Fitting.count({ where: { status: 'TERJADWAL' } });
      reply = `Saat ini terdapat ${totalScheduled} sesi fitting dengan status TERJADWAL. Kamu bisa melihat detail lengkapnya melalui endpoint GET /api/fittings.`;
    }
    // 2. Bantuan seputar ukuran & jahit
    else if (msg.includes('dada') || msg.includes('ukuran') || msg.includes('size')) {
      reply =
        'Panduan singkat ukuran kemeja/atasan standar (lingkar dada):\n' +
        '- S: 88–92 cm\n' +
        '- M: 94–98 cm\n' +
        '- L: 100–104 cm\n' +
        '- XL: 106–112 cm\n' +
        'Untuk hasil pas badan, tetap catat lingkar dada, pinggang, panggul, lebar bahu, dan panjang pakaian di form pesanan.';
    } else if (msg.includes('kain') || msg.includes('bahan') || msg.includes('kebaya')) {
      reply =
        'Rekomendasi bahan yang nyaman:\n' +
        '- Kebaya: Brokat halus dengan furing katun/silk agar tidak panas.\n' +
        '- Kemeja formal: Katun Jepang, Poplin, atau Toyobo.\n' +
        '- Jas/Blazer: Wool blend atau Semi-wool.\n' +
        '- Gamis: Satin Silk, Maxmara, atau Linen.';
    } else if (msg.includes('halo') || msg.includes('hai') || msg.includes('hi') || msg.includes('selamat')) {
      reply =
        'Halo! Saya Asisten PasJahit. Coba tanyakan:\n' +
        '- "Ringkasan data pesanan"\n' +
        '- "Daftar katalog model"\n' +
        '- "Info jadwal fitting"\n' +
        '- "Panduan ukuran lingkar dada"\n' +
        '- "Rekomendasi kain kebaya"';
    } else {
      reply =
        'Maaf, saya belum mengerti pertanyaan itu. Coba ketik salah satu kata kunci ini:\n' +
        '• ringkasan / pesanan\n' +
        '• katalog / model\n' +
        '• fitting / jadwal\n' +
        '• panduan ukuran\n' +
        '• rekomendasi kain';
    }

    return res.status(200).json({ reply });
  } catch (err) {
    return next(err);
  }
}

module.exports = { handleChat };