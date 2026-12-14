const Category = require('../models/categoryModel');

// GET /categories : dipakai frontend untuk pilihan kategori pada form tugas
exports.getAll = async (req, res, next) => {
  try {
    const data = await Category.find().sort('nama');
    res.status(200).json({ status: 'success', results: data.length, data });
  } catch (err) {
    next(err);
  }
};
