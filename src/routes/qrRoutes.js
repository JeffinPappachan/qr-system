const express = require('express');
const QRController = require('../controllers/qrController');

const router = express.Router();

/**
 * POST /api/qr/generate
 * Generate a QR code from input data
 *
 * JSON body fields:
 * - data (string) - The data to encode in QR
 *
 * Returns: PNG image of the generated QR code
 */
router.post('/generate', QRController.generateQR);

module.exports = router;
