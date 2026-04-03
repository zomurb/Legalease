// Content script to extract T&C text
console.log('[Legalease] Scanner active');

chrome.runtime.onMessage.addListener((request, _sender, sendResponse) => {
  if (request.action === 'EXTRACT_TEXT') {
    const text = extractPageText();
    sendResponse({ text });
  }
  return true;
});

function extractPageText(): string {
  // 1. Try to find the main content area to avoid nav/footer noise
  const selectors = [
    'main',
    'article',
    '.content',
    '#content',
    '.legal-content',
    '.terms-content'
  ];

  let root: Element | null = null;
  for (const selector of selectors) {
    const found = document.querySelector(selector);
    if (found) {
      root = found;
      break;
    }
  }

  // Fallback to body if no specific root found
  const source = root || document.body;
  
  // 2. Simple extraction: get all visible text, filtered a bit
  // We clones to avoid messing with live DOM
  const clone = source.cloneNode(true) as HTMLElement;
  
  // Remove script and style tags
  const trash = clone.querySelectorAll('script, style, nav, footer, iframe, noscript');
  trash.forEach(el => el.remove());

  return clone.innerText || clone.textContent || '';
}

export {}
