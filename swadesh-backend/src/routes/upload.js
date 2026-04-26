const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { protect } = require('../middleware/auth');

// ── POST /api/upload ──────────────────────────────────────────────────────────
// General-purpose image upload (requires login)
// Returns the relative URL of the uploaded file
router.post('/', protect, upload.single('file'), (req, res) => {
  try {
    if (!req.file)
      return res.status(400).json({ success: false, message: 'No file uploaded.' });

    const fileUrl = `/uploads/${req.file.filename}`;
    res.json({
      success: true,
      url: fileUrl,
      filename: req.file.filename,
      originalname: req.file.originalname,
      size: req.file.size,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── POST /api/upload/multiple ─────────────────────────────────────────────────
// Upload up to 5 images at once
router.post('/multiple', protect, upload.array('files', 5), (req, res) => {
  try {
    if (!req.files || !req.files.length)
      return res.status(400).json({ success: false, message: 'No files uploaded.' });

    const urls = req.files.map((f) => ({
      url: `/uploads/${f.filename}`,
      filename: f.filename,
      originalname: f.originalname,
    }));
    res.json({ success: true, files: urls });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
