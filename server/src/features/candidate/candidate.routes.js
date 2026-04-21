const express = require('express');
const router = express.Router();
// placeholder route for candidates
router.get('/', async (req, res) => {
  res.status(200).json({ message: 'candidate routes placeholder' });
});

module.exports = router;
