const QRCode = require('qrcode');

/**
 * QR Service - Handles deterministic QR code generation
 */
class QRService {
  /**
   * Generate a deterministic QR code from data
   * @param {string} data - The data to encode in the QR code
   * @returns {Promise<Buffer>} - QR code image buffer
   */
  async generateQR(data) {
    try {
      return await QRCode.toBuffer(data, {
        errorCorrectionLevel: 'H',
        margin: 4,
        width: 1024,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        },
        type: 'png'
      });
    } catch (error) {
      throw new Error(`QR generation failed: ${error.message}`);
    }
  }
}

module.exports = new QRService();
