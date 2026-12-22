const Category = require('../models/categoryModel');
const { errorHttp } = require('../middlewares/errorHandler');

// GET /categories : dipakai frontend untuk pilihan kategori pada form tugas
exports.getAll = async (req, res, next) => {
  try {
    const data = await Category.find().sort('nama');
    res.status(200).json({ status: 'success', results: data.length, data });
  } catch (err) {
    next(err);
  }
};

// POST /categories : tambah kategori baru (wajib login)
exports.create = async (req, res, next) => {
  try {
    const nama = typeof req.body.nama === 'string' ? req.body.nama.trim() : '';
    const deskripsi = typeof req.body.deskripsi === 'string' ? req.body.deskripsi.trim() : '';
    const warna = typeof req.body.warna === 'string' && req.body.warna.trim()
      ? req.body.warna.trim()
      : '#6c757d';

    if (!nama) return next(errorHttp(400, 'Nama kategori wajib diisi'));
    if (nama.length < 2) return next(errorHttp(400, 'Nama kategori minimal 2 karakter'));
    if (nama.length > 50) return next(errorHttp(400, 'Nama kategori maksimal 50 karakter'));
    if (deskripsi.length > 200) return next(errorHttp(400, 'Deskripsi maksimal 200 karakter'));
    if (!/^#[0-9a-fA-F]{6}$/.test(warna)) return next(errorHttp(400, 'Format warna harus hex 6 digit (contoh: #dc3545)'));

    const data = await Category.create({ nama, deskripsi, warna });
    res.status(201).json({ status: 'success', data });
  } catch (err) {
    next(err);
  }
};
