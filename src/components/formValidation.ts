/**
 * Accessible form validation after interaction using native :user-invalid,
 * synchronized aria-invalid / aria-describedby, polite live region, and WeakMap fallback.
 */

export function initContactForm(form: HTMLFormElement): void {
  const statusEl = document.getElementById('contact-form-status');
  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.className = 'visually-hidden';
  document.body.append(announcer);

  let announceTimer: number | undefined;
  let announcedField: HTMLElement | null = null;

  const linkError = (el: HTMLElement, shown: boolean) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const announceError = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const errorNode = document.getElementById(errorId);
    if (!errorNode) return;
    const labelText = el.labels?.[0]?.textContent?.trim() || '';
    const prefix = labelText ? `${labelText}: ` : '';
    window.clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = el;
    announceTimer = window.setTimeout(() => {
      announcer.textContent = prefix + (errorNode.textContent?.trim() || '');
    }, 500);
  };

  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
  const dirtyState = new WeakMap<Element, { hasInteracted: boolean; hasBlurred: boolean }>();
  const flagged = new WeakSet<Element>();
  const announced = new WeakSet<Element>();

  const syncControl = (
    el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
    announce = false
  ) => {
    let invalid = false;
    if (supportsUserInvalid) {
      invalid = el.matches(':user-invalid');
    } else {
      const state = dirtyState.get(el);
      const shouldEvaluate = Boolean(state?.hasInteracted && state?.hasBlurred);
      invalid = shouldEvaluate && !el.validity.valid;
      el.classList.toggle('user-invalid-fallback', invalid);
      el.classList.toggle('user-valid-fallback', shouldEvaluate && el.validity.valid);
    }

    if (invalid) {
      if (announce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el) {
        window.clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    }
  };

  const fields = Array.from(
    form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
      'input, select, textarea'
    )
  );

  fields.forEach((el) => {
    el.setAttribute('aria-invalid', 'false');
  });

  form.addEventListener(
    'blur',
    (e) => {
      const target = e.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
      if (!target?.matches?.('input, select, textarea')) return;
      const state = dirtyState.get(target) || { hasInteracted: false, hasBlurred: false };
      state.hasBlurred = true;
      dirtyState.set(target, state);
      syncControl(target, true);
    },
    true
  );

  form.addEventListener('input', (e) => {
    const target = e.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
    if (!target?.matches?.('input, select, textarea')) return;
    const state = dirtyState.get(target) || { hasInteracted: false, hasBlurred: false };
    state.hasInteracted = true;
    dirtyState.set(target, state);
    syncControl(target);
  });

  form.addEventListener(
    'change',
    (e) => {
      const target = e.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
      if (!target?.matches?.('input, select, textarea')) return;
      const state = dirtyState.get(target) || { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      state.hasBlurred = true;
      dirtyState.set(target, state);
      syncControl(target, true);
    },
    true
  );

  form.addEventListener(
    'invalid',
    (e) => {
      const target = e.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
      if (!target?.matches?.('input, select, textarea')) return;
      dirtyState.set(target, { hasInteracted: true, hasBlurred: true });
      announced.add(target);
      syncControl(target);
    },
    true
  );

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      return;
    }

    const data = new FormData(form);
    const topic = String(data.get('topic') || 'Allgemeine Anfrage');
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();

    // Route recipient by topic (Vorstand / Tourmanager / Allgemein)
    let recipient = 'info@rhy-wehra-schraenzer.de';
    if (topic === 'Auftrittsanfrage / Booking') {
      recipient = 'tourmanager@rhy-wehra-schraenzer.de';
    } else if (topic === 'Mitglied werden / Offene Probe') {
      recipient = '1.vorstand@rhy-wehra-schraenzer.de';
    }

    const subject = encodeURIComponent(`[Website] ${topic} – ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nE-Mail: ${email}\nThema: ${topic}\n\nNachricht:\n${message}`
    );
    const mailtoHref = `mailto:${recipient}?subject=${subject}&body=${body}`;

    if (statusEl) {
      statusEl.hidden = false;
      statusEl.innerHTML = `
        <strong>Vielen Dank, ${escapeHtml(name)}!</strong>
        Deine Anfrage ist bereit für den Versand an <code>${recipient}</code>.
        <div style="margin-block-start: 0.75rem; display: flex; flex-wrap: wrap; gap: 0.65rem;">
          <a href="${mailtoHref}" class="btn btn--primary btn--sm">Jetzt im E-Mail-Programm öffnen</a>
        </div>
      `;
      statusEl.focus();
    }

    form.reset();
    fields.forEach((el) => {
      dirtyState.delete(el);
      el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
    });
  });
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
