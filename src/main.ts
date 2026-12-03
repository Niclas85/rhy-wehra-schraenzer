import './styles/tokens.css';
import './styles/reset.css';
import './styles/layout.css';
import './styles/components.css';

import {
  CHRONIK_MILESTONES,
  GALLERY_ALBUMS,
  PRESS_ARTICLES,
  REGISTERS,
  TOUR_2026,
  VIDEOS,
  type RegisterKey,
  type TourEvent,
} from './data/siteData';
import {
  loadPublishedSiteContent,
  type EditableSiteContent,
} from './data/cmsStore';
import { initShell } from './components/shell';
import { bindDeclarativeLightboxes, lightbox } from './components/lightbox';
import { initMediaFacades } from './components/mediaFacade';
import { initContactForm } from './components/formValidation';
import { initAdminPage } from './components/adminPanel';

const pageId = document.body.dataset.page || 'home';
initShell(pageId);

async function bootstrap(): Promise<void> {
  if (pageId === 'admin') {
    initAdminPage();
    return;
  }

  const siteContent = await loadPublishedSiteContent();

  // Initialize page-specific interactive modules
  if (pageId === 'home') {
    renderHomeDynamicSections(siteContent);
  } else if (pageId === 'mitglieder') {
    renderMembersPage(siteContent);
  } else if (pageId === 'tour') {
    renderTourPage(siteContent);
  } else if (pageId === 'schraenzerball') {
    renderSchraenzerballGallery();
  } else if (pageId === 'galerie') {
    renderGalleryAlbumsPage();
  } else if (pageId === 'chronik') {
    renderChronikTimeline();
  } else if (pageId === 'verein') {
    renderBoardTables(siteContent);
  } else if (pageId === 'presse') {
    renderPressAndVideos();
  } else if (pageId === 'kontakt') {
    const form = document.getElementById('contact-form') as HTMLFormElement | null;
    if (form) initContactForm(form);
  }

  bindDeclarativeLightboxes();
  initMediaFacades();
}

void bootstrap();

/* ---------- HOME ---------- */
function renderHomeDynamicSections(content: EditableSiteContent): void {
  const n = content.newsProbe;
  const setText = (id: string, val: string) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setText('home-probe-badge', n.badge);
  setText('home-probe-title', n.title);
  setText('home-probe-desc', n.description);
  setText('home-probe-date', `📅 ${n.dateLabel}`);
  setText('home-probe-time', `🕔 ${n.timeLabel}`);
  setText('home-probe-loc', `📍 ${n.locationLabel}`);
  setText('home-probe-elig', n.eligibilityLabel);

  const setlistEl = document.getElementById('home-repertoire-list');
  if (setlistEl) {
    setlistEl.innerHTML = content.repertoire
      .map(
        (song, idx) => `
          <li class="setlist__item">
            <span class="setlist__num">${String(idx + 1).padStart(2, '0')}</span>
            <span class="setlist__title">${song.title}</span>
            <span class="setlist__artist">${song.artist}</span>
          </li>
        `
      )
      .join('');
  }

  const tourPreviewEl = document.getElementById('home-tour-preview');
  if (tourPreviewEl) {
    const featuredIds = new Set([
      '2027-01-09',
      '2027-01-30',
      '2027-01-31',
      '2027-02-06',
      '2027-02-08',
      '2027-02-09',
    ]);
    const featured = content.tour.filter((ev) => ev.highlight || featuredIds.has(ev.id)).slice(0, 6);
    const list = featured.length ? featured : content.tour.slice(0, 6);
    tourPreviewEl.innerHTML = list.map((ev) => renderTourRowHtml(ev, false)).join('');
  }
}

/* ---------- MITGLIEDER ---------- */
function renderMembersPage(content: EditableSiteContent): void {
  const membersList = content.members;
  const filterMount = document.getElementById('register-filters');
  const gridMount = document.getElementById('members-grid');
  const countEl = document.getElementById('members-count');
  const searchInput = document.getElementById('member-search') as HTMLInputElement | null;

  if (!filterMount || !gridMount) return;

  let activeRegister: RegisterKey | 'all' = 'all';
  let searchTerm = '';

  const counts = new Map<string, number>();
  for (const m of membersList) {
    counts.set(m.register, (counts.get(m.register) || 0) + 1);
  }

  const renderFilters = () => {
    const allPill = `
      <button type="button" class="filter-pill" data-register="all" aria-pressed="${activeRegister === 'all'}">
        Alle Register <span class="filter-pill__count">${membersList.length}</span>
      </button>
    `;
    const registerPills = REGISTERS.map(
      (reg) => `
        <button type="button" class="filter-pill" data-register="${reg.key}" aria-pressed="${activeRegister === reg.key}">
          ${reg.label} <span class="filter-pill__count">${counts.get(reg.key) || 0}</span>
        </button>
      `
    ).join('');

    filterMount.innerHTML = allPill + registerPills;

    filterMount.querySelectorAll<HTMLButtonElement>('[data-register]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeRegister = (btn.dataset.register as RegisterKey | 'all') || 'all';
        renderFilters();
        renderGrid();
      });
    });
  };

  const renderGrid = () => {
    const q = searchTerm.trim().toLowerCase();
    const filtered = membersList.filter((m) => {
      const matchesReg = activeRegister === 'all' || m.register === activeRegister;
      const matchesQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.registerLabel.toLowerCase().includes(q);
      return matchesReg && matchesQuery;
    });

    if (countEl) {
      countEl.textContent = `${filtered.length} von ${membersList.length} Schränzern angezeigt`;
    }

    if (!filtered.length) {
      gridMount.innerHTML = `
        <div class="card" style="grid-column: 1 / -1;">
          <p>Keine Mitglieder für diese Auswahl gefunden. Bitte passe Suche oder Register-Filter an.</p>
        </div>
      `;
      return;
    }

    gridMount.innerHTML = filtered
      .map(
        (member, idx) => `
          <article class="member-card">
            <button
              type="button"
              class="member-card__btn"
              data-member-idx="${idx}"
              aria-label="${member.name} (${member.registerLabel}) groß anzeigen"
            >
              <img
                src="${member.image}"
                alt="${member.name} – ${member.registerLabel}"
                width="400"
                height="300"
                loading="lazy"
                class="member-card__img ${member.isPlaceholder ? 'member-card__img--crest' : ''}"
              >
            </button>
            <div class="member-card__body">
              <h2 class="member-card__name">${member.name}</h2>
              <div class="member-card__register">${member.registerLabel}</div>
            </div>
          </article>
        `
      )
      .join('');

    const items = filtered.map((m) => ({
      src: m.image,
      alt: `${m.name} – ${m.registerLabel}`,
      caption: `${m.name} · Register: ${m.registerLabel}`,
    }));

    gridMount.querySelectorAll<HTMLButtonElement>('[data-member-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.memberIdx || 0);
        lightbox.open(items, idx);
      });
    });
  };

  searchInput?.addEventListener('input', () => {
    searchTerm = searchInput.value;
    renderGrid();
  });

  renderFilters();
  renderGrid();
}

/* ---------- TOUR '27 (+ RÜCKBLICK '26) ---------- */
function renderTourPage(content: EditableSiteContent): void {
  const seasonMount = document.getElementById('tour-season-tabs');
  const listMount = document.getElementById('tour-list-mount');
  const filterMount = document.getElementById('tour-filters');
  if (!listMount || !filterMount) return;

  let activeSeason: '2027' | '2026' = '2027';
  let activeMonth: 'all' | 'jan' | 'feb' = 'all';

  const getActiveList = () => (activeSeason === '2027' ? content.tour : TOUR_2026);

  const renderSeasons = () => {
    if (!seasonMount) return;
    seasonMount.innerHTML = `
      <button type="button" class="filter-pill" data-season="2027" aria-pressed="${activeSeason === '2027'}">
        Tour ’27 – Aktuell <span class="filter-pill__count">${content.tour.length}</span>
      </button>
      <button type="button" class="filter-pill" data-season="2026" aria-pressed="${activeSeason === '2026'}">
        Rückblick: Tour ’26 <span class="filter-pill__count">${TOUR_2026.length}</span>
      </button>
    `;

    seasonMount.querySelectorAll<HTMLButtonElement>('[data-season]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSeason = btn.dataset.season === '2026' ? '2026' : '2027';
        activeMonth = 'all';
        renderSeasons();
        renderFilters();
        renderList();
      });
    });
  };

  const renderFilters = () => {
    const tourList = getActiveList();
    const janCount = tourList.filter((e) => e.month === 'jan').length;
    const febCount = tourList.filter((e) => e.month === 'feb').length;
    const yearLabel = activeSeason;

    const options: { key: 'all' | 'jan' | 'feb'; label: string; count: number }[] = [
      { key: 'all', label: `Alle Termine ${yearLabel}`, count: tourList.length },
      { key: 'jan', label: `Januar ${yearLabel}`, count: janCount },
      { key: 'feb', label: `Februar ${yearLabel}`, count: febCount },
    ];
    filterMount.innerHTML = options
      .map(
        (opt) => `
          <button type="button" class="filter-pill" data-month="${opt.key}" aria-pressed="${activeMonth === opt.key}">
            ${opt.label} <span class="filter-pill__count">${opt.count}</span>
          </button>
        `
      )
      .join('');

    filterMount.querySelectorAll<HTMLButtonElement>('[data-month]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeMonth = (btn.dataset.month as 'all' | 'jan' | 'feb') || 'all';
        renderFilters();
        renderList();
      });
    });
  };

  const renderList = () => {
    const tourList = getActiveList();
    const events =
      activeMonth === 'all' ? tourList : tourList.filter((ev) => ev.month === activeMonth);
    listMount.innerHTML = events.map((ev) => renderTourRowHtml(ev, true)).join('');

    listMount.querySelectorAll<HTMLButtonElement>('[data-ics-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ev = tourList.find((item) => item.id === btn.dataset.icsId);
        if (ev) downloadIcsEvent(ev);
      });
    });
  };

  renderSeasons();
  renderFilters();
  renderList();
}

function renderTourRowHtml(ev: TourEvent, withCalendarBtn: boolean): string {
  const day = ev.dayLabel.split('.')[0];
  const monthShort = ev.month === 'jan' ? 'JAN' : 'FEB';
  return `
    <li class="tour-row ${ev.highlight ? 'tour-row--highlight' : ''}">
      <div class="tour-date-badge" aria-label="${ev.dayLabel}2026">
        <span class="tour-date-badge__day">${day}.</span>
        <span class="tour-date-badge__month">${monthShort}</span>
      </div>
      <div class="tour-row__info">
        <h3 class="tour-row__title">${ev.title}</h3>
        <div class="tour-row__meta">
          <span>${ev.location}</span>
          <span class="category-tag ${ev.highlight ? 'category-tag--highlight' : ''}">${ev.category}</span>
        </div>
      </div>
      ${
        withCalendarBtn
          ? `<div class="tour-row__actions">
               <button type="button" class="btn btn--outline-dark btn--sm" data-ics-id="${ev.id}" aria-label="${ev.title} als Kalendertermin (.ics) speichern">
                 + Kalender
               </button>
             </div>`
          : ''
      }
    </li>
  `;
}

function downloadIcsEvent(ev: TourEvent): void {
  const dtStart = ev.date.replaceAll('-', '');
  const nextDay = new Date(`${ev.date}T12:00:00Z`);
  nextDay.setUTCDate(nextDay.getUTCDate() + 1);
  const dtEnd = nextDay.toISOString().slice(0, 10).replaceAll('-', '');

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Rhy-Wehra-Schraenzer Oeflingen e.V.//Tour 2026//DE',
    'BEGIN:VEVENT',
    `UID:${ev.id}@rhy-wehra-schraenzer.de`,
    `DTSTART;VALUE=DATE:${dtStart}`,
    `DTEND;VALUE=DATE:${dtEnd}`,
    `SUMMARY:Rhy-Wehra-Schränzer: ${ev.title}`,
    `LOCATION:${ev.location}`,
    `DESCRIPTION:Auftritt der Rhy-Wehra-Schränzer Öflingen e.V. (${ev.category})`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `rws-${ev.id}.ics`;
  document.body.append(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/* ---------- SCHRÄNZERBALL GALLERY ---------- */
function renderSchraenzerballGallery(): void {
  const icsBtn = document.getElementById('schraenzerball-2027-ics');
  icsBtn?.addEventListener('click', () => {
    downloadIcsEvent({
      id: '2027-02-06-schraenzerball',
      date: '2027-02-06',
      dayLabel: '06.02.',
      month: 'feb',
      monthLabel: 'Februar',
      title: 'Schränzerball 2027 – Motto: World of Games (ab 19 Uhr, Eintritt 10 €)',
      location: 'Schulsporthalle Öflingen, Wehr-Öflingen',
      category: 'Highlight',
      highlight: true,
    });
  });

  const mount = document.getElementById('schraenzerball-gallery');
  const album = GALLERY_ALBUMS.find((a) => a.id === 'schraenzerball');
  if (!mount || !album) return;

  mount.innerHTML = album.photos
    .map(
      (photo, idx) => `
        <button
          type="button"
          class="gallery-tile"
          data-lightbox-group="schraenzerball"
          data-lightbox-src="${photo.src}"
          data-lightbox-alt="${photo.alt}"
          aria-label="${photo.alt} vergrößern"
        >
          <img
            src="${photo.src}"
            alt="${photo.alt}"
            width="600"
            height="400"
            ${idx < 4 ? '' : 'loading="lazy"'}
          >
        </button>
      `
    )
    .join('');
}

/* ---------- BILDERALBEN ---------- */
function renderGalleryAlbumsPage(): void {
  const tabsMount = document.getElementById('album-tabs');
  const gridMount = document.getElementById('album-grid');
  const headerMount = document.getElementById('album-active-header');
  if (!tabsMount || !gridMount || !headerMount) return;

  const params = new URLSearchParams(window.location.search);
  const initialParam = params.get('album');
  let activeAlbumId =
    GALLERY_ALBUMS.find((a) => a.id === initialParam)?.id || GALLERY_ALBUMS[0].id;

  const renderTabs = () => {
    tabsMount.innerHTML = GALLERY_ALBUMS.map(
      (album) => `
        <button
          type="button"
          class="filter-pill"
          data-album-id="${album.id}"
          aria-pressed="${album.id === activeAlbumId}"
        >
          ${album.title} (${album.year})
          <span class="filter-pill__count">${album.photos.length}</span>
        </button>
      `
    ).join('');

    tabsMount.querySelectorAll<HTMLButtonElement>('[data-album-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeAlbumId = (btn.dataset.albumId as typeof activeAlbumId) || 'schraenzerball';
        renderTabs();
        renderAlbum();
      });
    });
  };

  const renderAlbum = () => {
    const album = GALLERY_ALBUMS.find((a) => a.id === activeAlbumId) || GALLERY_ALBUMS[0];
    headerMount.innerHTML = `
      <h2 class="section-title">${album.title} <span style="color: var(--brand-orange-ink);">${album.year}</span></h2>
      <p class="section-lead">${album.subtitle}</p>
    `;

    gridMount.innerHTML = album.photos
      .map(
        (photo, idx) => `
          <button
            type="button"
            class="gallery-tile"
            data-album-photo-idx="${idx}"
            aria-label="${photo.alt} in der Bildvorschau öffnen"
          >
            <img
              src="${photo.src}"
              alt="${photo.alt}"
              width="600"
              height="400"
              ${idx < 6 ? '' : 'loading="lazy"'}
            >
          </button>
        `
      )
      .join('');

    const items = album.photos.map((p) => ({
      src: p.src,
      alt: p.alt,
      caption: `${album.title} (${album.year}) – ${p.alt}`,
    }));

    gridMount.querySelectorAll<HTMLButtonElement>('[data-album-photo-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        lightbox.open(items, Number(btn.dataset.albumPhotoIdx || 0));
      });
    });
  };

  renderTabs();
  renderAlbum();
}

/* ---------- CHRONIK ---------- */
function renderChronikTimeline(): void {
  const mount = document.getElementById('chronik-timeline');
  if (!mount) return;

  mount.innerHTML = CHRONIK_MILESTONES.map(
    (item, idx) => `
      <article class="timeline-item">
        <div>
          <div>
            <span class="timeline-item__year tabular-nums">${item.year}</span>
            ${item.haes ? `<span class="timeline-item__haes">Häs: ${item.haes}</span>` : ''}
          </div>
          <h2>${item.title}</h2>
          <p>${item.text}</p>
        </div>
        <figure class="timeline-item__media">
          <button
            type="button"
            class="member-card__btn"
            data-lightbox-group="chronik"
            data-lightbox-src="${item.image}"
            data-lightbox-alt="${item.imageAlt}"
            data-lightbox-caption="${item.year} – ${item.title}${item.haes ? ` (${item.haes})` : ''}"
            aria-label="${item.imageAlt} vergrößern"
          >
            <img
              src="${item.image}"
              alt="${item.imageAlt}"
              width="640"
              height="400"
              ${idx < 2 ? '' : 'loading="lazy"'}
            >
          </button>
        </figure>
      </article>
    `
  ).join('');
}

/* ---------- VORSTANDSCHAFT ---------- */
function renderBoardTables(content: EditableSiteContent): void {
  const vorstandMount = document.getElementById('vorstand-table-body');
  const supportMount = document.getElementById('support-table-body');

  const toRow = (m: EditableSiteContent['board'][number]) => `
    <tr>
      <th scope="row">${m.role}</th>
      <td>${m.name}</td>
      <td>${
        m.email
          ? `<a href="mailto:${m.email}">${m.email}</a>`
          : '<span style="color: var(--ink-on-light-muted);">über Vereinskontakt</span>'
      }</td>
    </tr>
  `;

  if (vorstandMount) {
    vorstandMount.innerHTML = content.board
      .filter((m) => m.group === 'vorstand')
      .map(toRow)
      .join('');
  }
  if (supportMount) {
    supportMount.innerHTML = content.board
      .filter((m) => m.group === 'unterstuetzung')
      .map(toRow)
      .join('');
  }
}

/* ---------- PRESSE & VIDEOS ---------- */
function renderPressAndVideos(): void {
  const videosMount = document.getElementById('videos-grid');
  const pressMount = document.getElementById('press-grid');

  if (videosMount) {
    videosMount.innerHTML = VIDEOS.map(
      (video) => `
        <article class="card card--dark" style="padding: 1.15rem; display: flex; flex-direction: column; gap: 0.9rem;">
          <div class="media-facade">
            <img
              src="media/generated/schraenzerball-hero.jpg"
              alt=""
              width="640"
              height="360"
              loading="lazy"
              class="media-facade__thumb"
            >
            <div class="media-facade__overlay">
              <span class="pill-tag pill-tag--accent">${video.year}</span>
              <button
                type="button"
                class="btn btn--primary btn--sm"
                data-youtube-load="${video.youtubeId}"
                data-youtube-title="${video.title}"
              >
                ▶ Video laden (YouTube)
              </button>
              <p class="media-facade__note">
                Datenschutz-Hinweis: Erst mit Klick wird eine Verbindung zu YouTube hergestellt.
              </p>
            </div>
          </div>
          <div>
            <h3 style="margin-block-end: 0.25rem; text-transform: uppercase;">${video.title}</h3>
            <p style="font-size: var(--text-sm); color: var(--ink-on-dark-muted);">${video.subtitle}</p>
          </div>
        </article>
      `
    ).join('');
  }

  if (pressMount) {
    pressMount.innerHTML = PRESS_ARTICLES.map(
      (article) => `
        <a href="${article.url}" target="_blank" rel="noopener noreferrer" class="press-card">
          <div>
            <span class="press-card__source">${article.source}</span>
            <h3 class="press-card__title">${article.title}</h3>
          </div>
          <span class="press-card__link">Artikel lesen (externer Link) ↗</span>
        </a>
      `
    ).join('');
  }
}
