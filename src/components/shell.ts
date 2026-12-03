import { NAV_ITEMS } from '../data/siteData';

export function initShell(activePageId: string): void {
  const headerMount = document.getElementById('site-header-mount');
  const footerMount = document.getElementById('site-footer-mount');

  const navLinksHtml = NAV_ITEMS.map((item) => {
    const current = item.id === activePageId ? ' aria-current="page"' : '';
    return `<li><a href="${item.href}"${current}>${item.label}</a></li>`;
  }).join('');

  if (headerMount) {
    headerMount.innerHTML = `
      <a href="#main-heading" class="skip-link visually-hidden">Zum Hauptinhalt springen</a>
      <header class="site-header">
        <div class="container site-header__inner">
          <a href="index.html" class="brand-link" aria-label="Rhy-Wehra-Schränzer Öflingen e.V. – Startseite">
            <img
              src="media/brand/crest.jpg"
              alt=""
              width="46"
              height="46"
              class="brand-link__crest"
            >
            <span class="brand-link__text">
              <span class="brand-link__name">Rhy-Wehra-Schränzer</span>
              <span class="brand-link__sub">Öflingen e.V. · Seit 1988</span>
            </span>
          </a>

          <nav class="desktop-nav" aria-label="Hauptnavigation">
            <ul>${navLinksHtml}</ul>
          </nav>

          <div class="header-actions">
            <a
              href="mitglied-werden.html"
              class="btn btn--primary btn--sm header-cta"
              ${activePageId === 'mitglied-werden' ? 'aria-current="page"' : ''}
            >
              Mitglied werden
            </a>
            <button
              type="button"
              id="drawer-open"
              class="drawer-trigger"
              aria-label="Menü öffnen"
              aria-expanded="false"
              aria-controls="mobile-drawer"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
              <span>Menü</span>
            </button>
          </div>
        </div>
      </header>

      <dialog class="Drawer" id="mobile-drawer" aria-label="Mobile Navigation">
        <div class="Drawer-scroller">
          <nav class="Drawer-sheet" aria-label="Mobile Hauptnavigation">
            <div class="Drawer-header">
              <a href="index.html" class="brand-link">
                <img src="media/brand/crest.jpg" alt="" width="40" height="40" class="brand-link__crest">
                <span class="brand-link__text">
                  <span class="brand-link__name">RWS Öflingen</span>
                  <span class="brand-link__sub">Gipfelstürmer</span>
                </span>
              </a>
              <button type="button" id="drawer-close" class="Drawer-close" aria-label="Menü schließen" autofocus>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            <ul class="Drawer-nav">
              ${navLinksHtml}
              <li><a href="mitglied-werden.html"${activePageId === 'mitglied-werden' ? ' aria-current="page"' : ''}>Mitglied werden</a></li>
              <li><a href="kontakt.html"${activePageId === 'kontakt' ? ' aria-current="page"' : ''}>Kontakt</a></li>
            </ul>

            <div class="Drawer-footer">
              <a href="mitglied-werden.html" class="btn btn--primary">Werde ein Schränzer</a>
              <a href="kontakt.html" class="btn btn--outline-dark">Kontakt &amp; Buchung</a>
            </div>
          </nav>
        </div>
      </dialog>
    `;

    setupNavigationDrawer();
  }

  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a href="index.html" class="brand-link">
                <img src="media/brand/crest.jpg" alt="" width="46" height="46" loading="lazy" class="brand-link__crest">
                <span class="brand-link__text">
                  <span class="brand-link__name">Rhy-Wehra-Schränzer</span>
                  <span class="brand-link__sub">Öflingen e.V. · Seit 1988</span>
                </span>
              </a>
              <p class="footer-brand__desc">
                Männerguggenmusik aus Öflingen am Hochrhein – mit Begeisterung, sattem Brass-Sound
                und Kameradschaft auf den Bühnen der Region und ganz Deutschlands.
              </p>
            </div>

            <div>
              <h2 class="footer-heading">Verein &amp; Musik</h2>
              <ul class="footer-list">
                <li><a href="tour.html">Tour ’27 &amp; Tour ’26</a></li>
                <li><a href="schraenzerball.html">Schränzerball 2027</a></li>
                <li><a href="mitglieder.html">Mitglieder &amp; Register</a></li>
                <li><a href="chronik.html">Vereinschronik (seit 1985)</a></li>
              </ul>
            </div>

            <div>
              <h2 class="footer-heading">Einblicke &amp; Mitmachen</h2>
              <ul class="footer-list">
                <li><a href="galerie.html">Bilderalben</a></li>
                <li><a href="presse.html">Presse &amp; Videos</a></li>
                <li><a href="mitglied-werden.html">Aktiv- &amp; Passivmitglied werden</a></li>
                <li><a href="verein.html">Vorstandschaft &amp; Probelokal</a></li>
              </ul>
            </div>

            <div>
              <h2 class="footer-heading">Kontakt</h2>
              <ul class="footer-list">
                <li>Rhy-Wehra Schränzer e.V.</li>
                <li>Postfach 02, 79664 Wehr-Öflingen</li>
                <li>Probelokal: Hallenkeller, Wehratalstr. 48</li>
                <li><a href="mailto:info@rhy-wehra-schraenzer.de">info@rhy-wehra-schraenzer.de</a></li>
                <li><a href="kontakt.html">Zum Kontaktformular →</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} Rhy-Wehra-Schränzer Öflingen e.V. · Registernummer 4VR490 (Amtsgericht Bad Säckingen)</span>
            <nav class="footer-legal" aria-label="Rechtliches">
              <a href="kontakt.html">Kontakt</a>
              <a href="impressum.html">Impressum</a>
              <a href="datenschutz.html">Datenschutzerklärung</a>
              <a href="admin.html">Admin</a>
            </nav>
          </div>
        </div>
      </footer>
    `;
  }
}

function setupNavigationDrawer(): void {
  const drawer = document.getElementById('mobile-drawer') as HTMLDialogElement | null;
  const openBtn = document.getElementById('drawer-open') as HTMLButtonElement | null;
  const closeBtn = document.getElementById('drawer-close') as HTMLButtonElement | null;
  const scroller = drawer?.querySelector('.Drawer-scroller') as HTMLElement | null;
  const sheet = drawer?.querySelector('.Drawer-sheet') as HTMLElement | null;

  if (!drawer || !openBtn || !closeBtn || !scroller || !sheet) return;

  async function openDrawer() {
    if (!drawer || !scroller) return;
    drawer.showModal();

    if (!CSS.supports('scroll-initial-target', 'nearest')) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' });
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      );
    }

    scroller.scrollTo({ left: 0, behavior: 'auto' });
  }

  function closeDrawer() {
    if (!scroller) return;
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
  }

  function onDrawerOpened() {
    openBtn?.setAttribute('aria-expanded', 'true');
  }

  function onDrawerClosed() {
    if (drawer?.open) {
      drawer.close();
    }
    openBtn?.setAttribute('aria-expanded', 'false');
  }

  const visibleThreshold = 1 / Math.max(window.innerWidth, 320);

  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries.at(-1);
      if (!entry) return;
      if (entry.intersectionRatio < visibleThreshold && drawer.open) {
        onDrawerClosed();
      }
      if (entry.intersectionRatio === 1 && drawer.open) {
        onDrawerOpened();
      }
    },
    { root: drawer, threshold: [visibleThreshold, 1] }
  );

  observer.observe(sheet);

  if (!CSS.supports('animation-timeline: scroll()')) {
    scroller.addEventListener('scroll', () => {
      const width = sheet.offsetWidth || 1;
      const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / width));
      drawer.style.setProperty('--drawer-backdrop', String(ratio));
    });
  }

  openBtn.addEventListener('click', () => {
    void openDrawer();
  });
  closeBtn.addEventListener('click', closeDrawer);

  drawer.addEventListener('click', (event) => {
    if (!sheet.contains(event.target as Node)) {
      closeDrawer();
    }
  });

  drawer.addEventListener('cancel', (event) => {
    if (event.cancelable) {
      event.preventDefault();
      closeDrawer();
    }
  });
}
