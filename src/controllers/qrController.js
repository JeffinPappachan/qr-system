const QRService = require('../services/qrService');
const { cleanContent, isValidContent } = require('../utils/validator');
const ErrorHandler = require('../utils/errorHandler');

/**
 * QR Controller - Handles deterministic QR code generation
 */
class QRController {
  /**
   * Generate QR code from input data
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  async generateQR(req, res) {
    try {
      const { data } = req.body;

      if (typeof data !== 'string') {
        throw ErrorHandler.createValidationError('Data field is required');
      }

      const cleanedData = cleanContent(data);

      if (!isValidContent(cleanedData)) {
        throw ErrorHandler.createValidationError('Invalid data. Provide non-empty text up to 4000 characters.');
      }

      const qrBuffer = await QRService.generateQR(cleanedData);

      res.set({
        'Content-Type': 'image/png',
        'Content-Disposition': 'attachment; filename="qr-code.png"',
        'Content-Length': qrBuffer.length
      });

      res.send(qrBuffer);
    } catch (error) {
      console.error('Controller error:', error);
      ErrorHandler.handle(error, req, res);
    }
  }
}

module.exports = new QRController();
