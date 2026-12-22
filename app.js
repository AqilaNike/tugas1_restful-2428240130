require('dotenv').config();
const mongoose = require('mongoose');
const express = require('express');
const cors = require('cors');

const logger = require('./middlewares/logger');
const { notFoundHandler, errorHandler } = require('./middlewares/errorHandler');

// ---------- Route per modul ----------
const taskRoutes = require('./routes/taskRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// ---------- Koneksi MongoDB (cached untuk Vercel serverless) ----------
let koneksiPromise = null;
async function connectDB() {
  if (mongoose.connection.readyState === 1) return;
  if (!process.env.DB_URI) {
    throw new Error('DB_URI belum diisi di environment variables');
  }
  if (!koneksiPromise) {
    koneksiPromise = mongoose.connect(process.env.DB_URI).catch((err) => {
      koneksiPromise = null;
      throw err;
    });
  }
  await koneksiPromise;
}

// ---------- Middleware global ----------
const corsOrigin = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map((s) => s.trim().replace(/\/$/, ''))
  : '*';

app.use(logger);
app.use(cors({
  origin: corsOrigin,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());

// ---------- Route dasar ----------
app.get('/', (req, res) => {
  res.send('Server RESTful API Task Manager berjalan!');
});

// Pastikan database terhubung sebelum memproses route API
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
});

app.use('/tasks', taskRoutes);
app.use('/categories', categoryRoutes);
app.use('/auth', authRoutes);

// ---------- Handler 404 dan Error Handler (Paling Bawah) ----------
app.use(notFoundHandler);
app.use(errorHandler);

// ---------- Jalankan server lokal (bukan di Vercel) ----------
if (require.main === module && !process.env.VERCEL) {
  if (!process.env.JWT_SECRET) {
    console.error('JWT_SECRET belum diisi di .env');
    process.exit(1);
  }
  connectDB()
    .then(() => {
      console.log('Terhubung ke MongoDB');
      app.listen(PORT, () => console.log(`Server berjalan di http://localhost:${PORT}`));
    })
    .catch((err) => {
      console.error('Gagal terhubung ke MongoDB:', err.message);
      process.exit(1);
    });
}

module.exports = app;
