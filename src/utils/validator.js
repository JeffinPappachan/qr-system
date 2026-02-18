/**
 * Content Validator Utility
 * Cleans, normalizes, and validates extracted content
 * before encoding into a QR code.
 */

/**
 * Clean and normalize extracted content
 * - Trims whitespace
 * - Removes illegal/control characters
 * - Validates and normalizes URLs
 * - Collapses multiple spaces into single space
 * 
 * @param {string} content - Raw extracted content
 * @returns {string} Cleaned content
 */
const cleanContent = (content) => {
  if (!content) return '';

  let cleaned = content;

  // Remove control characters (except newline and tab)
  cleaned = cleaned.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');

  // Trim leading/trailing whitespace
  cleaned = cleaned.trim();

  // Collapse multiple spaces into single space
  cleaned = cleaned.replace(/[ \t]+/g, ' ');

  // Collapse multiple newlines into max two
  cleaned = cleaned.replace(/\n{3,}/g, '\n\n');

  // If content looks like a URL, normalize it
  if (isURL(cleaned)) {
    cleaned = normalizeURL(cleaned);
  }

  return cleaned;
};

/**
 * Check if content is a valid URL
 * 
 * @param {string} content - Content to check
 * @returns {boolean} True if content is a URL
 */
const isURL = (content) => {
  // Single line check - URLs don't span multiple lines
  if (content.includes('\n')) return false;

  try {
    // Try parsing as URL
    const url = new URL(content);
    return ['http:', 'https:', 'ftp:', 'mailto:'].includes(url.protocol);
  } catch {
    // Check for common URL patterns without protocol
    const urlPattern = /^(www\.)?[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+([\/\?#].*)?$/;
    return urlPattern.test(content);
  }
};

/**
 * Normalize a URL string
 * - Add https:// if no protocol specified
 * - Remove trailing slashes (for consistency)
 * 
 * @param {string} url - URL to normalize
 * @returns {string} Normalized URL
 */
const normalizeURL = (url) => {
  let normalized = url.trim();

  // Add https:// if no protocol
  if (!normalized.match(/^[a-zA-Z]+:\/\//)) {
    normalized = 'https://' + normalized;
  }

  // Validate the final URL
  try {
    const parsed = new URL(normalized);
    return parsed.href;
  } catch {
    return url; // Return original if normalization fails
  }
};

/**
 * Validate that content is suitable for QR encoding
 * 
 * @param {string} content - Content to validate
 * @returns {boolean} True if content is valid for QR encoding
 */
const isValidContent = (content) => {
  if (!content || typeof content !== 'string') return false;

  const trimmed = content.trim();

  // Must have at least 1 character
  if (trimmed.length === 0) return false;

  // QR codes can hold up to ~4296 alphanumeric chars at level H
  // Limit to a safe maximum
  if (trimmed.length > 4000) return false;

  return true;
};

module.exports = {
  cleanContent,
  isURL,
  normalizeURL,
  isValidContent
};
