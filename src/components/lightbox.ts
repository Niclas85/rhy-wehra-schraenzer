export interface LightboxItem {
  src: string;
  alt: string;
  caption?: string;
}

class LightboxController {
  private dialog: HTMLDialogElement | null = null;
  private imgEl: HTMLImageElement | null = null;
  private captionEl: HTMLElement | null = null;
  private counterEl: HTMLElement | null = null;
  private prevBtn: HTMLButtonElement | null = null;
  private nextBtn: HTMLButtonElement | null = null;
  private items: LightboxItem[] = [];
  private currentIndex = 0;

  private ensureDialog(): void {
    if (this.dialog) return;

    const dialog = document.createElement('dialog');
    dialog.className = 'Lightbox';
    dialog.setAttribute('closedby', 'any');
    dialog.setAttribute('aria-label', 'Bildvorschau');

    dialog.innerHTML = `
      <div class="Lightbox__frame">
        <div class="Lightbox__bar">
          <span class="Lightbox__counter" id="lightbox-counter">1 / 1</span>
          <form method="dialog">
            <button type="submit" class="btn btn--outline-dark btn--sm" aria-label="Bildvorschau schließen" autofocus>
              Schließen ✕
            </button>
          </form>
        </div>
        <div class="Lightbox__stage">
          <img class="Lightbox__img" src="" alt="">
        </div>
        <div class="Lightbox__controls">
          <p class="Lightbox__caption"></p>
          <div class="Lightbox__nav">
            <button type="button" class="btn btn--outline-dark btn--sm" data-lightbox-prev aria-label="Vorheriges Bild">
              ← Zurück
            </button>
            <button type="button" class="btn btn--outline-dark btn--sm" data-lightbox-next aria-label="Nächstes Bild">
              Weiter →
            </button>
          </div>
        </div>
      </div>
    `;

    document.body.append(dialog);

    this.dialog = dialog;
    this.imgEl = dialog.querySelector('.Lightbox__img');
    this.captionEl = dialog.querySelector('.Lightbox__caption');
    this.counterEl = dialog.querySelector('#lightbox-counter');
    this.prevBtn = dialog.querySelector('[data-lightbox-prev]');
    this.nextBtn = dialog.querySelector('[data-lightbox-next]');

    this.prevBtn?.addEventListener('click', () => this.step(-1));
    this.nextBtn?.addEventListener('click', () => this.step(1));

    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        this.step(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        this.step(1);
      }
    });

    // Fallback for browsers without native <dialog closedby="any"> support
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
      });
    }
  }

  public open(items: LightboxItem[], startIndex = 0): void {
    if (!items.length) return;
    this.ensureDialog();
    this.items = items;
    this.currentIndex = Math.max(0, Math.min(startIndex, items.length - 1));
    this.render();
    if (this.dialog && !this.dialog.open) {
      this.dialog.showModal();
    }
  }

  private step(delta: number): void {
    if (this.items.length <= 1) return;
    this.currentIndex = (this.currentIndex + delta + this.items.length) % this.items.length;
    this.render();
  }

  private render(): void {
    const item = this.items[this.currentIndex];
    if (!item || !this.imgEl || !this.captionEl || !this.counterEl) return;

    this.imgEl.src = item.src;
    this.imgEl.alt = item.alt;
    this.captionEl.textContent = item.caption || item.alt;
    this.counterEl.textContent =
      this.items.length > 1 ? `${this.currentIndex + 1} / ${this.items.length}` : 'Einzelansicht';

    const showNav = this.items.length > 1;
    if (this.prevBtn) this.prevBtn.hidden = !showNav;
    if (this.nextBtn) this.nextBtn.hidden = !showNav;
  }
}

export const lightbox = new LightboxController();

export function bindDeclarativeLightboxes(root: ParentNode = document): void {
  const triggers = Array.from(root.querySelectorAll<HTMLElement>('[data-lightbox-src]'));
  const groups = new Map<string, HTMLElement[]>();

  for (const el of triggers) {
    const group = el.dataset.lightboxGroup || '__single__';
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group)!.push(el);
  }

  for (const [group, elements] of groups.entries()) {
    elements.forEach((el, index) => {
      if (el.dataset.lightboxBound === 'true') return;
      el.dataset.lightboxBound = 'true';
      el.addEventListener('click', () => {
        if (group === '__single__') {
          lightbox.open([
            {
              src: el.dataset.lightboxSrc || '',
              alt: el.dataset.lightboxAlt || '',
              caption: el.dataset.lightboxCaption || el.dataset.lightboxAlt || '',
            },
          ]);
        } else {
          const items: LightboxItem[] = elements.map((itemEl) => ({
            src: itemEl.dataset.lightboxSrc || '',
            alt: itemEl.dataset.lightboxAlt || '',
            caption: itemEl.dataset.lightboxCaption || itemEl.dataset.lightboxAlt || '',
          }));
          lightbox.open(items, index);
        }
      });
    });
  }
}
