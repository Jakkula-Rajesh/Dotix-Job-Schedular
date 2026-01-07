const express = require('express');
const db = require('./db');

const router = express.Router();

// TEST ROUTE (TEMP)
router.get('/jobs', (req, res) => {
  db.all('SELECT * FROM jobs', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

module.exports = router;
