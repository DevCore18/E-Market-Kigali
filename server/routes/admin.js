const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.get('/dashboard', authMiddleware, adminMiddleware, adminController.getDashboard);
router.get('/products', authMiddleware, adminMiddleware, adminController.manageProducts);
router.post('/products', authMiddleware, adminMiddleware, adminController.addProduct);
router.put('/products/:id', authMiddleware, adminMiddleware, adminController.updateProduct);
router.delete('/products/:id', authMiddleware, adminMiddleware, adminController.deleteProduct);
router.get('/orders', authMiddleware, adminMiddleware, adminController.getAllOrders);
router.get('/analytics', authMiddleware, adminMiddleware, adminController.getAnalytics);

module.exports = router;
