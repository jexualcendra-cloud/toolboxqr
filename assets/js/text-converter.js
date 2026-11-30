/**
 * ToolboxQR - Case Converter & Text Cleaner Tool
 */

document.addEventListener('DOMContentLoaded', () => {
  const textarea = document.getElementById('tc-textarea');
  if (!textarea) return;

  const btnUpper = document.getElementById('tc-btn-upper');
  const btnLower = document.getElementById('tc-btn-lower');
  const btnTitle = document.getElementById('tc-btn-title');
  const btnSentence = document.getElementById('tc-btn-sentence');
  const btnCleanSpaces = document.getElementById('tc-btn-clean-spaces');
  const btnCleanLines = document.getElementById('tc-btn-clean-lines');
  const btnRemoveAccents = document.getElementById('tc-btn-remove-accents');
  const btnTrim = document.getElementById('tc-btn-trim');
  const btnCopy = document.getElementById('tc-btn-copy');
  const btnClear = document.getElementById('tc-btn-clear');

  function toTitleCase(str) {
    return str.toLowerCase().replace(/(^|\s|["'([{])(\p{L})/gu, (match, separator, char) => {
      return separator + char.toUpperCase();
    });
  }

  function toSentenceCase(str) {
    return str.toLowerCase().replace(/(^\s*|\.\s*|\?\s*|!\s*)(\p{L})/gu, (match, prefix, char) => {
      return prefix + char.toUpperCase();
    });
  }

  function removeAccents(str) {
    return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  if (btnUpper) {
    btnUpper.addEventListener('click', () => {
      textarea.value = textarea.value.toUpperCase();
    });
  }

  if (btnLower) {
    btnLower.addEventListener('click', () => {
      textarea.value = textarea.value.toLowerCase();
    });
  }

  if (btnTitle) {
    btnTitle.addEventListener('click', () => {
      textarea.value = toTitleCase(textarea.value);
    });
  }

  if (btnSentence) {
    btnSentence.addEventListener('click', () => {
      textarea.value = toSentenceCase(textarea.value);
    });
  }

  if (btnCleanSpaces) {
    btnCleanSpaces.addEventListener('click', () => {
      textarea.value = textarea.value.replace(/[^\S\r\n]+/g, ' ');
    });
  }

  if (btnCleanLines) {
    btnCleanLines.addEventListener('click', () => {
      textarea.value = textarea.value.replace(/\n\s*\n+/g, '\n');
    });
  }

  if (btnRemoveAccents) {
    btnRemoveAccents.addEventListener('click', () => {
      textarea.value = removeAccents(textarea.value);
    });
  }

  if (btnTrim) {
    btnTrim.addEventListener('click', () => {
      textarea.value = textarea.value.split('\n').map(line => line.trim()).join('\n').trim();
    });
  }

  if (btnCopy) {
    btnCopy.addEventListener('click', () => {
      copyToClipboard(textarea.value);
    });
  }

  if (btnClear) {
    btnClear.addEventListener('click', () => {
      textarea.value = '';
      showToast(translations[currentLang]?.toast_cleared || 'Texto limpiado');
      textarea.focus();
    });
  }
});
