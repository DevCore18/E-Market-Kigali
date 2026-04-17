const express = require('express');
const router = express.Router();

// Payment processing routes
router.post('/stripe', (req, res) => {
  res.json({ message: 'Stripe payment' });
});

router.post('/paypal', (req, res) => {
  res.json({ message: 'PayPal payment' });
});

module.exports = router;
