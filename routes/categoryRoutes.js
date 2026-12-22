const express = require('express');
const router = express.Router();
const c = require('../controllers/categoryController');
const verifyToken = require('../middlewares/verifyToken');
const hanyaRole = require('../middlewares/hanyaRole');

// Baca kategori: publik
router.get('/', c.getAll);

// Tambah kategori: wajib login (user atau admin)
router.post('/', verifyToken, hanyaRole('user', 'admin'), c.create);

module.exports = router;
