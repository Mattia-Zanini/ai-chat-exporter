var StringUtils = {
  sanitizeFilename(text) {
    return text
      .replace(/[\\/:*?"<>|.]/g, '')
      .replace(/\s+/g, '_')
      .replace(/^_+|_+$/g, '');
  },

  removeCitations(text) {
    return text
      .replace(/\[cite_start\]/g, '')
      .replace(/\[cite:[\d,\s]+\]/g, '')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }
};

function sanitizeCustomFilename(filename) {
  const base = filename.trim().replace(/\.[^/.]+$/, '');
  return base.replace(/[^a-zA-Z0-9_\-]/g, '_');
}

// Gemini pages report "<chat title> - Gemini" in document.title. Drop the
// suffix and treat the bare site name as "no title".
function cleanGeminiTitle(raw) {
  const title = (raw || '').trim().replace(/\s+[-–]\s+(Google\s+)?Gemini$/i, '').trim();
  return /^(Google\s+)?Gemini$/i.test(title) ? '' : title;
}

if (typeof module !== 'undefined') module.exports = { StringUtils, sanitizeCustomFilename, cleanGeminiTitle };
