const test = require('node:test');
const assert = require('node:assert');
const { StringUtils, sanitizeCustomFilename, cleanGeminiTitle } = require('../src/lib/text.js');

test('sanitizeFilename strips illegal characters and dots', () => {
  assert.equal(StringUtils.sanitizeFilename('My Chat: v1.2 / test*?'), 'My_Chat_v12_test');
});

test('sanitizeFilename returns empty for a blank title', () => {
  assert.equal(StringUtils.sanitizeFilename('   '), '');
});

test('sanitizeFilename keeps dashes and underscores', () => {
  assert.equal(StringUtils.sanitizeFilename('my_chat-2026'), 'my_chat-2026');
});

test('sanitizeCustomFilename strips a user typed extension', () => {
  assert.equal(sanitizeCustomFilename('my report.md'), 'my_report');
});

test('sanitizeCustomFilename neutralises paths', () => {
  assert.equal(sanitizeCustomFilename('../../etc/passwd'), '______etc_passwd');
});

test('removeCitations strips Gemini cite markers', () => {
  assert.equal(
    StringUtils.removeCitations('Hello[cite_start] world[cite:1, 2]\n\n\n\nBye'),
    'Hello world\n\nBye'
  );
});

test('removeCitations leaves normal plus signs alone', () => {
  assert.equal(StringUtils.removeCitations('x + 2 = 3'), 'x + 2 = 3');
});

test('cleanGeminiTitle drops the " - Gemini" suffix', () => {
  assert.equal(cleanGeminiTitle('Signal Processing - Gemini'), 'Signal Processing');
});

test('cleanGeminiTitle treats the bare site name as no title', () => {
  assert.equal(cleanGeminiTitle('Gemini'), '');
  assert.equal(cleanGeminiTitle('Google Gemini'), '');
  assert.equal(cleanGeminiTitle('  '), '');
});

test('cleanGeminiTitle keeps a title that contains "Gemini"', () => {
  assert.equal(cleanGeminiTitle('Best Gemini prompts - Gemini'), 'Best Gemini prompts');
});
