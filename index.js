require('dotenv').config();
const express = require('express');
const cors = require('cors');
const setupSwagger = require('./docs/swagger');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const customerRoutes = require('./routes/customerRoutes');
const garmentModelRoutes = require('./routes/garmentModelRoutes');
const orderRoutes = require('./routes/orderRoutes');
const fittingRoutes = require('./routes/fittingRoutes');
const { swaggerUi, openapiDocument, swaggerUiOptions } = require('./docs/swagger');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Dokumentasi Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapiDocument, swaggerUiOptions));
setupSwagger(app);

// Cek status server
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: '0073_API_PasJahit',
    timestamp: new Date().toISOString()
  });
});

// Daftarkan 6 modul API
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/garment-models', garmentModelRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/fittings', fittingRoutes);

// Handler 404
app.use((req, res) => {
  res.status(404).json({ message: 'Endpoint tidak ditemukan' });
});

// Error handler global
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Terjadi kesalahan pada server' });
});

// Hanya jalankan listen saat tidak di lingkungan serverless Vercel
if (process.env.VERCEL !== '1') {
  app.listen(PORT, () => {
    console.log(`Server PasJahit API berjalan di http://localhost:${PORT}`);
    console.log(`Swagger UI tersedia di http://localhost:${PORT}/api-docs`);
  });
}

module.exports = app;