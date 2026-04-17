const express = require('express');
const router = express.Router();

// Cart operations - stored in frontend state/localStorage
router.post('/', (req, res) => {
  res.json({ message: 'Cart operations' });
});

module.exports = router;
