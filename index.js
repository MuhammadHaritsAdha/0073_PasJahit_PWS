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
const chatRoutes = require('./routes/chatRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Dokumentasi Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapiDocument, swaggerUiOptions));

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

app.use('/api/chat', chatRoutes);

app.get('/chat', (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>PasJahit Assistant</title>
  <style>
    * { box-sizing: border-box; font-family: system-ui, -apple-system, sans-serif; }
    body { margin: 0; background: #f3f4f6; display: flex; justify-content: center; align-items: center; min-height: 100vh; padding: 16px; }
    .chat-card { width: 100%; max-width: 480px; background: #fff; border-radius: 16px; box-shadow: 0 10px 25px rgba(0,0,0,0.08); display: flex; flex-direction: column; height: 80vh; overflow: hidden; }
    .header { background: #1e293b; color: #fff; padding: 16px 20px; }
    .header h2 { margin: 0; font-size: 18px; }
    .header p { margin: 4px 0 0; font-size: 12px; color: #cbd5e1; }
    .messages { flex: 1; padding: 16px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; }
    .bubble { max-width: 82%; padding: 10px 14px; border-radius: 12px; font-size: 14px; line-height: 1.45; white-space: pre-wrap; }
    .bot { background: #f1f5f9; color: #0f172a; align-self: flex-start; border-bottom-left-radius: 4px; }
    .user { background: #2563eb; color: #fff; align-self: flex-end; border-bottom-right-radius: 4px; }
    .quick { display: flex; gap: 6px; padding: 8px 16px; overflow-x: auto; border-top: 1px solid #e2e8f0; }
    .quick button { border: 1px solid #cbd5e1; background: #fff; border-radius: 999px; padding: 6px 12px; font-size: 12px; cursor: pointer; white-space: nowrap; }
    .quick button:hover { background: #eff6ff; border-color: #2563eb; }
    .input-row { display: flex; gap: 8px; padding: 12px 16px; border-top: 1px solid #e2e8f0; }
    .input-row input { flex: 1; padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 10px; font-size: 14px; outline: none; }
    .input-row button { background: #2563eb; color: #fff; border: none; border-radius: 10px; padding: 0 18px; font-weight: 600; cursor: pointer; }
    .input-row button:hover { background: #1d4ed8; }
  </style>
</head>
<body>
  <div class="chat-card">
    <div class="header">
      <h2>PasJahit Assistant</h2>
      <p>Asisten informasi katalog, pesanan, fitting & panduan jahit</p>
    </div>
    <div id="messages" class="messages">
      <div class="bubble bot">Halo! Saya Asisten PasJahit. Ada yang bisa saya bantu hari ini?</div>
    </div>
    <div class="quick">
      <button onclick="sendQuick('Ringkasan pesanan')">Ringkasan</button>
      <button onclick="sendQuick('Daftar katalog model')">Katalog</button>
      <button onclick="sendQuick('Info jadwal fitting')">Fitting</button>
      <button onclick="sendQuick('Panduan ukuran lingkar dada')">Ukuran</button>
      <button onclick="sendQuick('Rekomendasi kain kebaya')">Kain</button>
    </div>
    <form class="input-row" onsubmit="handleSubmit(event)">
      <input id="input" type="text" placeholder="Ketik pesan..." autocomplete="off" />
      <button type="submit">Kirim</button>
    </form>
  </div>
  <script>
    const messagesEl = document.getElementById('messages');
    const inputEl = document.getElementById('input');
    function addBubble(text, role) {
      const div = document.createElement('div');
      div.className = 'bubble ' + role;
      div.textContent = text;
      messagesEl.appendChild(div);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }
    async function sendMessage(text) {
      addBubble(text, 'user');
      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: text })
        });
        const data = await res.json();
        addBubble(data.reply || data.message || 'Tidak ada respons.', 'bot');
      } catch {
        addBubble('Gagal menghubungi server. Coba lagi nanti.', 'bot');
      }
    }
    function sendQuick(text) { sendMessage(text); }
    function handleSubmit(e) {
      e.preventDefault();
      const text = inputEl.value.trim();
      if (!text) return;
      inputEl.value = '';
      sendMessage(text);
    }
  </script>
</body>
</html>`);
});

// Hanya jalankan listen saat tidak di lingkungan serverless Vercel
if (process.env.VERCEL !== '1') {
  app.listen(PORT, () => {
    console.log(`Server PasJahit API berjalan di http://localhost:${PORT}`);
    console.log(`Swagger UI tersedia di http://localhost:${PORT}/api-docs`);
  });
}

module.exports = app;