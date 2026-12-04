import { gsap, ScrollTrigger, scrollTo } from '../lib/motion';
import { $, $$ } from '../lib/dom';

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const FALLBACK_EMAIL = 'info@blueroutelogistics.co.in';

function validate(input: Field): string {
  const v = input.value.trim();
  if (input.required && !v) return 'Required';
  if (input instanceof HTMLInputElement) {
    if (input.type === 'email' && v && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) return 'Invalid email';
    if (input.type === 'tel' && v && v.replace(/\D/g, '').length < 10) return 'Invalid phone';
  }
  return '';
}

/** Client-side validation; posts to `data-endpoint` or falls back to mailto. */
export function initForms(): void {
  $$<HTMLFormElement>('form[data-form]').forEach((form) => {
    form.noValidate = true;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      let firstError: HTMLElement | null = null;
      $$('.field', form).forEach((f) => {
        f.classList.remove('is-error');
        $('.err', f)?.remove();
        const input = f.querySelector<Field>('input, select, textarea');
        const msg = input ? validate(input) : '';
        if (!msg) return;
        f.classList.add('is-error');
        f.insertAdjacentHTML('beforeend', `<span class="err">${msg}</span>`);
        firstError ??= f;
      });
      if (firstError) return scrollTo(firstError, -140);

      const data = new FormData(form);
      const button = $<HTMLButtonElement>('[type=submit]', form);
      if (button) button.disabled = true;
      try {
        const endpoint = form.dataset.endpoint;
        if (endpoint) {
          const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
        } else {
          const body = Array.from(data.entries())
            .filter(([, v]) => typeof v === 'string' && v)
            .map(([k, v]) => `${k}: ${String(v)}`)
            .join('\n');
          const subject = encodeURIComponent(form.dataset.subject ?? 'Website enquiry');
          window.location.href = `mailto:${form.dataset.mailto ?? FALLBACK_EMAIL}?subject=${subject}&body=${encodeURIComponent(body)}`;
        }
        const done = form.parentElement?.querySelector<HTMLElement>('.form-success');
        if (done) {
          gsap.to(form, {
            autoAlpha: 0, y: -20, duration: 0.4,
            onComplete: () => {
              form.style.display = 'none';
              done.classList.add('is-on');
              gsap.from(done, { y: 30, autoAlpha: 0, duration: 0.8, ease: 'expo.out' });
              ScrollTrigger.refresh();
            },
          });
        }
      } catch {
        alert(`Sorry — the message could not be sent. Please call 98922 72769 or email ${FALLBACK_EMAIL}`);
      } finally {
        if (button) button.disabled = false;
      }
    });
  });
}

/** Import / Export switch on the enquiry page. */
export function initSegmented(): void {
  $$('.seg').forEach((seg) => {
    const pill = $('.seg__pill', seg);
    const buttons = $$<HTMLButtonElement>('button', seg);
    const input = seg.dataset.target ? $<HTMLInputElement>(seg.dataset.target) : null;
    const place = (b: HTMLButtonElement | undefined): void => {
      if (!b || !pill) return;
      pill.style.width = `${b.offsetWidth}px`;
      pill.style.transform = `translateX(${b.offsetLeft - 5}px)`;
    };
    const active = (): HTMLButtonElement | undefined => buttons.find((b) => b.classList.contains('is-active')) ?? buttons[0];
    buttons.forEach((b) =>
      b.addEventListener('click', () => {
        buttons.forEach((x) => x.classList.toggle('is-active', x === b));
        place(b);
        const value = b.dataset.value ?? '';
        if (input) input.value = value;
        $$('[data-mode-text]').forEach((t) => {
          const next = t.dataset[value.toLowerCase()];
          if (!next) return;
          gsap.to(t, { autoAlpha: 0, y: 8, duration: 0.2, onComplete: () => { t.textContent = next; gsap.to(t, { autoAlpha: 1, y: 0, duration: 0.4 }); } });
        });
      }),
    );
    requestAnimationFrame(() => place(active()));
    window.addEventListener('resize', () => place(active()));
  });
}
