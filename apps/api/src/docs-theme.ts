/**
 * Accessibility fixes for the interactive API reference (Swagger UI), which fails several WCAG 2.1 AA checks as shipped:
 * low-contrast labels, a logo without alt text, an unlabelled field, a button with no name and controls nested in buttons.
 */
export const DOCS_UI_CONFIG = { layout: "BaseLayout", deepLinking: false } as const;

export const DOCS_CSS = `
.swagger-ui .opblock .opblock-summary-method { color: #fff; }
.swagger-ui .opblock.opblock-get .opblock-summary-method { background: #1d5fa8; }
.swagger-ui .opblock.opblock-post .opblock-summary-method { background: #1b6e4d; }
.swagger-ui .opblock.opblock-put .opblock-summary-method { background: #8a5300; }
.swagger-ui .opblock.opblock-patch .opblock-summary-method { background: #19705f; }
.swagger-ui .opblock.opblock-delete .opblock-summary-method { background: #b3261e; }
.swagger-ui .btn.authorize { color: #1b6e4d; border-color: #1b6e4d; }
.swagger-ui .btn.authorize svg { fill: #1b6e4d; }
.swagger-ui .btn.cancel { color: #b3261e; border-color: #b3261e; }
.swagger-ui .btn.execute { background: #1d5fa8; border-color: #1d5fa8; color: #fff; }
.swagger-ui .info .title small { background: #4a5568; }
.swagger-ui .info .title small.version-stamp { background: #1b6e4d; }
.swagger-ui a.nostyle, .swagger-ui .info a, .swagger-ui .opblock-tag small, .swagger-ui .parameter__in, .swagger-ui .parameter__type, .swagger-ui .prop-format, .swagger-ui .opblock-summary-description, .swagger-ui .response-col_links, .swagger-ui .model-title, .swagger-ui .tab li, .swagger-ui table thead tr th, .swagger-ui .opblock-summary-path__deprecated { color: #2b3440; }
.swagger-ui .info a { color: #1d5fa8; text-decoration: underline; }
.swagger-ui .parameter__name.required span, .swagger-ui .parameter__name.required::after { color: #b3261e; }
.swagger-ui :focus-visible { outline: 3px solid #1d5fa8; outline-offset: 2px; }
`;

/** Names unnamed buttons and fields, and turns a link nested inside a button into plain text (the button keeps the action). */
export const DOCS_JS = `
(function () {
  function fix() {
    document.querySelectorAll('.swagger-ui button:not([aria-label])').forEach(function (b) {
      if (!(b.textContent || '').trim()) b.setAttribute('aria-label', b.getAttribute('title') || (b.className.indexOf('copy') >= 0 ? 'Copy to clipboard' : b.className.indexOf('authorization') >= 0 ? 'Authorize this request' : 'Toggle section'));
    });
    document.querySelectorAll('.swagger-ui button a').forEach(function (a) {
      var s = document.createElement('span'); s.className = a.className; while (a.firstChild) s.appendChild(a.firstChild); a.replaceWith(s);
    });
    document.querySelectorAll('.swagger-ui img:not([alt])').forEach(function (i) { i.setAttribute('alt', ''); });
    document.querySelectorAll('.swagger-ui input:not([aria-label]), .swagger-ui select:not([aria-label]), .swagger-ui textarea:not([aria-label])').forEach(function (f) {
      if (f.id && document.querySelector('label[for="' + f.id + '"]')) return;
      var row = f.closest('tr'); var name = row && row.querySelector('.parameter__name');
      f.setAttribute('aria-label', (name && name.textContent.replace('*', '').trim()) || f.getAttribute('placeholder') || f.getAttribute('title') || 'Value');
    });
  }
  new MutationObserver(fix).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', fix);
})();
`;

export const DOCS_THEME = { title: "Tesseract API reference", css: [{ filename: "a11y.css", content: DOCS_CSS }], js: [{ filename: "a11y.js", content: DOCS_JS }] };
