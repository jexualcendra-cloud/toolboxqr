/**
 * ToolboxQR - Cryptographically Secure Password Generator
 */

document.addEventListener('DOMContentLoaded', () => {
  const displayEl = document.getElementById('pw-display');
  if (!displayEl) return;

  const lengthSlider = document.getElementById('pw-length');
  const lengthVal = document.getElementById('pw-length-val');
  const chkUppercase = document.getElementById('pw-chk-uppercase');
  const chkLowercase = document.getElementById('pw-chk-lowercase');
  const chkNumbers = document.getElementById('pw-chk-numbers');
  const chkSymbols = document.getElementById('pw-chk-symbols');
  const chkExcludeSimilar = document.getElementById('pw-chk-exclude-similar');

  const strengthBar = document.getElementById('pw-strength-bar');
  const strengthText = document.getElementById('pw-strength-text');

  const btnCopy = document.getElementById('pw-btn-copy');
  const btnRefresh = document.getElementById('pw-btn-refresh');

  const CHAR_SETS = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
  };

  const SIMILAR_CHARS = /[il1Lo0O]/g;

  function generateSecurePassword() {
    let length = parseInt(lengthSlider.value, 10) || 16;
    let pool = '';

    if (chkUppercase.checked) pool += CHAR_SETS.uppercase;
    if (chkLowercase.checked) pool += CHAR_SETS.lowercase;
    if (chkNumbers.checked) pool += CHAR_SETS.numbers;
    if (chkSymbols.checked) pool += CHAR_SETS.symbols;

    if (chkExcludeSimilar.checked) {
      pool = pool.replace(SIMILAR_CHARS, '');
    }

    // Fallback if user unchecks all boxes
    if (!pool) {
      chkLowercase.checked = true;
      pool = CHAR_SETS.lowercase;
    }

    const array = new Uint32Array(length);
    window.crypto.getRandomValues(array);

    let password = '';
    for (let i = 0; i < length; i++) {
      password += pool[array[i] % pool.length];
    }

    displayEl.textContent = password;
    updateStrength(password, pool.length);
  }

  function updateStrength(password, poolSize) {
    // Entropy formula: length * log2(poolSize)
    const entropy = password.length * Math.log2(poolSize || 2);
    let percent = 25;
    let color = 'var(--danger)';
    let labelKey = 'pw_strength_weak';

    if (entropy < 40) {
      percent = 25;
      color = 'var(--danger)';
      labelKey = 'pw_strength_weak';
    } else if (entropy < 65) {
      percent = 50;
      color = 'var(--warning)';
      labelKey = 'pw_strength_fair';
    } else if (entropy < 85) {
      percent = 75;
      color = '#3b82f6';
      labelKey = 'pw_strength_good';
    } else {
      percent = 100;
      color = 'var(--success)';
      labelKey = 'pw_strength_strong';
    }

    strengthBar.style.width = `${percent}%`;
    strengthBar.style.backgroundColor = color;
    strengthText.textContent = translations[currentLang]?.[labelKey] || labelKey;
  }

  // Update slider badge
  lengthSlider.addEventListener('input', () => {
    lengthVal.textContent = lengthSlider.value;
    generateSecurePassword();
  });

  // Checkbox triggers
  [chkUppercase, chkLowercase, chkNumbers, chkSymbols, chkExcludeSimilar].forEach(chk => {
    chk.addEventListener('change', generateSecurePassword);
  });

  // Copy button
  btnCopy.addEventListener('click', () => {
    copyToClipboard(displayEl.textContent);
  });

  // Refresh button
  btnRefresh.addEventListener('click', () => {
    btnRefresh.style.transform = 'rotate(180deg)';
    setTimeout(() => { btnRefresh.style.transform = 'none'; }, 200);
    generateSecurePassword();
  });

  // Language update listener
  window.addEventListener('languageChanged', () => {
    const poolSize = (chkUppercase.checked ? 26 : 0) + (chkLowercase.checked ? 26 : 0) + (chkNumbers.checked ? 10 : 0) + (chkSymbols.checked ? 25 : 0);
    updateStrength(displayEl.textContent, poolSize);
  });

  // Initial password
  generateSecurePassword();
});
