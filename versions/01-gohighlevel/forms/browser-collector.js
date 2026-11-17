// browser-collector.js: run inside a page (Firecrawl executeJavascript action, or a browser console) to list every
// form, field and button the page has drawn, including inside shadow roots (the GoHighLevel chat widget). It reads only:
// it types nothing and sends nothing. Used on 2026-11-16 for forms/consultation-form.json and forms/chat-widget.json.

(() => {
  const out = { url: location.href, title: document.title, at: new Date().toISOString(), shadowHosts: [], iframes: [], forms: [], controls: [], shadowHtml: [] };
  const roots = [];
  const walk = (root, path) => {
    roots.push([root, path]);
    root.querySelectorAll('*').forEach(el => {
      if (el.shadowRoot) {
        const p = path + ' > ' + el.tagName.toLowerCase() + (el.id ? '#' + el.id : '');
        out.shadowHosts.push(p);
        walk(el.shadowRoot, p + '::shadow');
      }
    });
  };
  walk(document, 'document');
  const strip = h => h.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '<style>/* kept out: css */</style>').replace(/\sstyle="[^"]{200,}"/gi, ' style="/* long */"');
  for (const [root, path] of roots) {
    root.querySelectorAll('iframe').forEach(f => out.iframes.push({ root: path, src: f.src, title: f.title || null, id: f.id || null }));
    root.querySelectorAll('input,textarea,select,button').forEach(el => {
      const r = el.getBoundingClientRect();
      let label = '';
      if (el.id) { try { const l = root.querySelector('label[for="' + CSS.escape(el.id) + '"]'); if (l) label = l.innerText.trim(); } catch (e) {} }
      if (!label) { const l = el.closest('label'); if (l) label = l.innerText.trim(); }
      const box = el.closest('form, .c-form, [id^="form-"]');
      out.controls.push({ root: path, tag: el.tagName.toLowerCase(), type: el.getAttribute('type'), name: el.getAttribute('name'), id: el.id || null,
        placeholder: el.getAttribute('placeholder'), required: !!el.required, dataRequired: el.getAttribute('data-required'), ariaLabel: el.getAttribute('aria-label'),
        label: label || null, text: el.tagName === 'BUTTON' ? el.innerText.trim() : null, pattern: el.getAttribute('pattern'), maxlength: el.getAttribute('maxlength'),
        options: el.tagName === 'SELECT' ? [...el.options].slice(0, 12).map(o => o.text) : undefined, optionCount: el.tagName === 'SELECT' ? el.options.length : undefined,
        visible: r.width > 0 && r.height > 0, container: box ? (box.id || box.className.toString().slice(0, 60)) : null });
    });
    root.querySelectorAll('form, .c-form').forEach(f => out.forms.push({ root: path, id: f.id || null, cls: String(f.className).slice(0, 80), action: f.getAttribute('action'), method: f.getAttribute('method'),
      htmlLength: f.outerHTML.length, html: strip(f.outerHTML).slice(0, 40000) }));
    if (path !== 'document') out.shadowHtml.push({ root: path, htmlLength: root.innerHTML.length, html: strip(root.innerHTML).slice(0, 30000) });
  }
  return JSON.stringify(out);
})()
