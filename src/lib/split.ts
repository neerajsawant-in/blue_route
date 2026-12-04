/**
 * Splits an element's text into word spans while keeping inline markup
 * (accent spans, <br>) intact. `masked` wraps each word for slide-up reveals.
 */
export function splitWords(el: HTMLElement, masked = true): HTMLElement[] {
  if (!el.dataset.splitDone) {
    const walk = (node: Node): void => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          (n.textContent ?? '').split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.append(' ');
              return;
            }
            const w = document.createElement('span');
            w.className = 'w';
            w.textContent = part;
            if (masked) {
              const m = document.createElement('span');
              m.className = 'line-mask';
              m.append(w);
              frag.append(m);
            } else frag.append(w);
          });
          n.replaceWith(frag);
        } else if (n instanceof HTMLElement && n.tagName !== 'BR' && !n.classList.contains('w')) walk(n);
      });
    };
    walk(el);
    el.dataset.splitDone = '1';
    el.classList.add('is-split');
  }
  return Array.from(el.querySelectorAll<HTMLElement>('.w'));
}
