// Content script to extract T&C text with improved reliability
console.log('[Legalease] Scanner active');

// Simple listener for messages from popup
chrome.runtime.onMessage.addListener((request, _sender, sendResponse) => {
  if (request.action === 'PING') {
    sendResponse({ status: 'ready' });
  } else if (request.action === 'EXTRACT_TEXT') {
    try {
      const text = extractPageText();
      sendResponse({ text });
    } catch (err) {
      console.error('[Legalease] Extraction error:', err);
      sendResponse({ text: '', error: 'Failed to extract text' });
    }
  }
  return true; // Keep channel open for async response
});

function extractPageText(): string {
  // Target only high-value content containers
  const selectors = [
    'main', 'article', '.content', '#content', 
    '.legal-content', '.terms-content', '[role="main"]',
    '.privacy-policy', '.terms-of-service', '#main-content'
  ];

  let root: HTMLElement | null = null;
  for (const selector of selectors) {
    const found = document.querySelector(selector) as HTMLElement;
    if (found && found.innerText && found.innerText.length > 500) {
      root = found;
      break;
    }
  }

  // Fallback if no specific container is found
  const source = root || document.body;
  
  // Clone to avoid side effects
  const clone = source.cloneNode(true) as HTMLElement;
  
  // Aggressive cleaning: remove non-content elements
  const selectorsToRemove = [
    'script', 'style', 'nav', 'footer', 'header', 
    'iframe', 'noscript', 'aside', '.ads', '#ads',
    '.sidebar', '#sidebar', '.menu', '#menu',
    'svg', 'button', 'input', 'form'
  ];
  
  selectorsToRemove.forEach(selector => {
    clone.querySelectorAll(selector).forEach(el => el.remove());
  });

  // Get text and clean up whitespace/special chars
  const text = clone.innerText || clone.textContent || '';
  return text
    .replace(/[\r\n]+/g, '\n') // Standardize line breaks
    .replace(/\s\s+/g, ' ')    // Collapse multiple spaces
    .trim();
}

export {}
