const express = require('express');
const router = express.Router();

// User profile, settings, wishlist, etc.
router.get('/:id', (req, res) => {
  res.json({ message: 'User profile' });
});

module.exports = router;
