const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const verifyToken = require('../middlewares/verifyToken');
const hanyaRole = require('../middlewares/hanyaRole');

// Baca data: publik
router.get('/', taskController.getAll);
router.get('/:id', taskController.getById);

// Tambah dan ubah: wajib login (user atau admin)
router.post('/', verifyToken, hanyaRole('user', 'admin'), taskController.create);
router.put('/:id', verifyToken, hanyaRole('user', 'admin'), taskController.update);

// Hapus: khusus admin
router.delete('/:id', verifyToken, hanyaRole('admin'), taskController.remove);

module.exports = router;
