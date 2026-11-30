/**
 * ToolboxQR - Real-Time Word & Character Counter
 */

document.addEventListener('DOMContentLoaded', () => {
  const textarea = document.getElementById('wc-textarea');
  if (!textarea) return;

  // Stat displays
  const countWords = document.getElementById('wc-count-words');
  const countChars = document.getElementById('wc-count-chars');
  const countCharsNoSpaces = document.getElementById('wc-count-chars-no-spaces');
  const countSentences = document.getElementById('wc-count-sentences');
  const countParagraphs = document.getElementById('wc-count-paragraphs');
  const readingTimeEl = document.getElementById('wc-reading-time');
  const speakingTimeEl = document.getElementById('wc-speaking-time');
  const densityBody = document.getElementById('wc-density-body');

  // Action buttons
  const btnCopy = document.getElementById('wc-btn-copy');
  const btnClear = document.getElementById('wc-btn-clear');

  const stopWords = new Set([
    // Spanish common words
    'de','la','que','el','en','y','a','los','del','se','las','por','un','para','con','no','una','su','al','lo','como','más','pero','sus','le','ya','o','este','sí','porque','esta','entre','cuando','muy','sin','sobre','también','me','hasta','hay','donde','quien','desde','todo','nos','durante','todos','uno','les','ni','contra','otros','ese','eso','ante','ellos','e','esto','mí','antes','algunos','qué','unos','yo','otro','otras','otra','él','tanto','esa','estos','mucho','quienes','nada','muchos','cual','poco','ella','estar','estas','algunas','algo','nosotros',
    // English common words
    'the','be','to','of','and','a','in','that','have','i','it','for','not','on','with','he','as','you','do','at','this','but','his','by','from','they','we','say','her','she','or','an','will','my','one','all','would','there','their','what','so','up','out','if','about','who','get','which','go','me','when','make','can','like','time','no','just','him','know','take','people','into','year','your','good','some','could','them','see','other','than','then','now','look','only','come','its','over','think','also','back','after','use','two','how','our','work','first','well','way','even','new','want','because','any','these','give','day','most','us'
  ]);

  function formatTime(totalSeconds) {
    if (totalSeconds < 60) {
      return totalSeconds <= 1 ? '1 s' : `${totalSeconds} s`;
    }
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return secs > 0 ? `${mins} min ${secs} s` : `${mins} min`;
  }

  function analyzeText() {
    const text = textarea.value;

    // Characters
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s/g, '').length;

    // Words
    const wordMatches = text.trim().match(/[\p{L}\p{N}_'-]+/gu) || [];
    const words = text.trim() === '' ? 0 : wordMatches.length;

    // Sentences
    const sentenceMatches = text.trim().match(/[^.!?]+[.!?]+(\s|$)/g);
    const sentences = text.trim() === '' ? 0 : (sentenceMatches ? sentenceMatches.length : (words > 0 ? 1 : 0));

    // Paragraphs
    const paragraphs = text.trim() === '' ? 0 : text.split(/\n+/).filter(p => p.trim().length > 0).length;

    // Reading & Speaking times
    // Average reading: 200 words/min -> 3.33 words/sec
    // Average speaking: 130 words/min -> 2.16 words/sec
    const readingSeconds = Math.ceil(words / (200 / 60));
    const speakingSeconds = Math.ceil(words / (130 / 60));

    // Update stats DOM
    countWords.textContent = words.toLocaleString();
    countChars.textContent = chars.toLocaleString();
    countCharsNoSpaces.textContent = charsNoSpaces.toLocaleString();
    countSentences.textContent = sentences.toLocaleString();
    countParagraphs.textContent = paragraphs.toLocaleString();
    readingTimeEl.textContent = words > 0 ? formatTime(readingSeconds) : '0 s';
    speakingTimeEl.textContent = words > 0 ? formatTime(speakingSeconds) : '0 s';

    // Keyword density
    updateKeywordDensity(wordMatches, words);
  }

  function updateKeywordDensity(wordList, totalWords) {
    if (!densityBody) return;
    densityBody.innerHTML = '';

    if (totalWords === 0) {
      const emptyRow = document.createElement('tr');
      emptyRow.innerHTML = `<td colspan="3" style="text-align: center; color: var(--text-muted); padding: 1.5rem;" data-i18n="wc_no_data">${translations[currentLang]?.wc_no_data || 'Escribe contenido para ver el análisis de densidad.'}</td>`;
      densityBody.appendChild(emptyRow);
      return;
    }

    const freqMap = {};
    for (let word of wordList) {
      const cleaned = word.toLowerCase();
      if (cleaned.length < 2 || stopWords.has(cleaned)) continue;
      freqMap[cleaned] = (freqMap[cleaned] || 0) + 1;
    }

    const sortedWords = Object.keys(freqMap)
      .map(k => ({ word: k, count: freqMap[k], percent: ((freqMap[k] / totalWords) * 100).toFixed(1) }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);

    if (sortedWords.length === 0) {
      const emptyRow = document.createElement('tr');
      emptyRow.innerHTML = `<td colspan="3" style="text-align: center; color: var(--text-muted); padding: 1.5rem;">${currentLang === 'es' ? 'No se detectaron palabras clave significativas.' : 'No significant keywords detected.'}</td>`;
      densityBody.appendChild(emptyRow);
      return;
    }

    const maxCount = sortedWords[0].count;

    sortedWords.forEach(item => {
      const barWidth = Math.max(10, Math.round((item.count / maxCount) * 100));
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${item.word}</strong></td>
        <td>${item.count}</td>
        <td>
          <div class="density-bar-container">
            <div class="density-bar" style="width: ${barWidth}%;"></div>
            <span>${item.percent}%</span>
          </div>
        </td>
      `;
      densityBody.appendChild(tr);
    });
  }

  // Listeners
  textarea.addEventListener('input', analyzeText);

  if (btnCopy) {
    btnCopy.addEventListener('click', () => {
      copyToClipboard(textarea.value);
    });
  }

  if (btnClear) {
    btnClear.addEventListener('click', () => {
      textarea.value = '';
      analyzeText();
      showToast(translations[currentLang]?.toast_cleared || 'Texto limpiado');
      textarea.focus();
    });
  }

  // Initial calculation
  analyzeText();
});
