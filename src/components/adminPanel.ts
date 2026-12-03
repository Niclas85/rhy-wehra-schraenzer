import {
  loadSiteContent,
  resetSiteContent,
  saveSiteContent,
  type EditableSiteContent,
} from '../data/cmsStore';
import { REGISTERS, type RegisterKey, type TourEvent } from '../data/siteData';

// SHA-256 of "johannes:chef"
const ADMIN_CREDENTIAL_HASH =
  'bdb1a3fe8ef17ba4d05ec196bd308c2b95a07c7efe6f9b6df73a567b42b0577e';
const SESSION_KEY = 'rws_admin_session_v1';

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function initAdminPage(): void {
  const mount = document.getElementById('admin-app');
  if (!mount) return;

  const isAuthenticated = () => window.sessionStorage.getItem(SESSION_KEY) === 'Johannes';

  if (isAuthenticated()) {
    renderDashboard(mount);
  } else {
    renderLogin(mount);
  }
}

function renderLogin(mount: HTMLElement): void {
  mount.innerHTML = `
    <div class="container--narrow">
      <div class="card" style="max-inline-size: 460px; margin-inline: auto;">
        <span class="eyebrow">Geschützter Vereinsbereich</span>
        <h2 class="section-title" style="font-size: var(--text-xl); margin-block-end: 0.45rem;">
          Admin-Anmeldung
        </h2>
        <p style="color: var(--ink-on-light-muted); font-size: var(--text-sm); margin-block-end: 1.5rem;">
          Melde dich an, um Tourdaten, Repertoire, News, Mitglieder und Vorstandschaft zu verwalten.
        </p>

        <div id="admin-login-error" class="form-status" style="background: var(--status-error-bg); border-color: #f3b1b1; color: var(--status-error); margin-block-end: 1rem;" role="alert" hidden>
          Benutzername oder Passwort ist leider nicht korrekt.
        </div>

        <form id="admin-login-form" class="form-stack">
          <div class="field">
            <label for="admin-user">Benutzername</label>
            <input
              type="text"
              id="admin-user"
              name="username"
              required
              autocomplete="username"
              autofocus
            >
          </div>
          <div class="field">
            <label for="admin-pass">Passwort</label>
            <input
              type="password"
              id="admin-pass"
              name="password"
              required
              autocomplete="current-password"
            >
          </div>
          <button type="submit" class="btn btn--primary">Anmelden</button>
        </form>
      </div>
    </div>
  `;

  const form = document.getElementById('admin-login-form') as HTMLFormElement | null;
  const errEl = document.getElementById('admin-login-error');

  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const username = String(formData.get('username') || '').trim();
    const password = String(formData.get('password') || '');

    const hash = await sha256Hex(`${username.toLowerCase()}:${password}`);
    if (hash === ADMIN_CREDENTIAL_HASH) {
      window.sessionStorage.setItem(SESSION_KEY, 'Johannes');
      renderDashboard(mount);
    } else if (errEl) {
      errEl.hidden = false;
      (document.getElementById('admin-pass') as HTMLInputElement | null)?.focus();
    }
  });
}

type AdminTab = 'news' | 'tour' | 'repertoire' | 'members' | 'board' | 'publish';

function renderDashboard(mount: HTMLElement): void {
  let content: EditableSiteContent = loadSiteContent();
  let activeTab: AdminTab = 'news';
  let activeTourSeason: '2027' | '2026' = '2027';
  let feedbackMsg = '';

  const setFeedback = (msg: string) => {
    feedbackMsg = msg;
    const banner = document.getElementById('admin-feedback');
    if (banner) {
      banner.textContent = msg;
      banner.hidden = !msg;
    }
  };

  const commitLocal = (msg: string) => {
    saveSiteContent(content);
    setFeedback(msg);
  };

  const render = () => {
    const tabs: { key: AdminTab; label: string }[] = [
      { key: 'news', label: 'Top-Event / News' },
      { key: 'tour', label: `Touren ’27 & ’26 (${content.tour.length}/${content.tour2026.length})` },
      { key: 'repertoire', label: `Repertoire (${content.repertoire.length})` },
      { key: 'members', label: `Mitglieder (${content.members.length})` },
      { key: 'board', label: 'Vorstandschaft' },
      { key: 'publish', label: 'Speichern & GitHub' },
    ];

    mount.innerHTML = `
      <div class="container" style="display: grid; gap: 1.75rem;">
        <div class="card card--dark" style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem;">
          <div>
            <span class="pill-tag pill-tag--accent">Angemeldet als Johannes</span>
            <h2 style="font-size: var(--text-xl); text-transform: uppercase; margin: 0.55rem 0 0.2rem;">
              RWS Verwaltungsbereich
            </h2>
            <p style="color: var(--ink-on-dark-muted); font-size: var(--text-sm); margin: 0;">
              Änderungen werden sofort in deinem Browser gespeichert und können unter „Speichern &amp; GitHub“ exportiert oder direkt veröffentlicht werden.
            </p>
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 0.65rem;">
            <a href="index.html" class="btn btn--outline-dark btn--sm">Website ansehen ↗</a>
            <button type="button" id="admin-logout" class="btn btn--outline-dark btn--sm">Abmelden</button>
          </div>
        </div>

        <div id="admin-feedback" class="form-status" role="status" ${feedbackMsg ? '' : 'hidden'}>
          ${escapeHtml(feedbackMsg)}
        </div>

        <div class="filter-bar" role="tablist" aria-label="Verwaltungsbereiche">
          ${tabs
            .map(
              (t) => `
                <button
                  type="button"
                  role="tab"
                  class="filter-pill"
                  data-admin-tab="${t.key}"
                  aria-selected="${t.key === activeTab}"
                  aria-pressed="${t.key === activeTab}"
                >
                  ${t.label}
                </button>
              `
            )
            .join('')}
        </div>

        <div id="admin-tab-panel"></div>
      </div>
    `;

    document.getElementById('admin-logout')?.addEventListener('click', () => {
      window.sessionStorage.removeItem(SESSION_KEY);
      renderLogin(mount);
    });

    mount.querySelectorAll<HTMLButtonElement>('[data-admin-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = (btn.dataset.adminTab as AdminTab) || 'news';
        render();
      });
    });

    const panel = document.getElementById('admin-tab-panel');
    if (!panel) return;

    if (activeTab === 'news') renderNewsTab(panel);
    else if (activeTab === 'tour') renderTourTab(panel);
    else if (activeTab === 'repertoire') renderRepertoireTab(panel);
    else if (activeTab === 'members') renderMembersTab(panel);
    else if (activeTab === 'board') renderBoardTab(panel);
    else renderPublishTab(panel);
  };

  /* ---- TAB 1: NEWS / OFFENE PROBE ---- */
  const renderNewsTab = (panel: HTMLElement) => {
    const n = content.newsProbe;
    panel.innerHTML = `
      <div class="card">
        <h3 style="text-transform: uppercase; font-size: var(--text-xl); margin-block-end: 1rem;">
          Startseite: Highlight &amp; Offene Probe bearbeiten
        </h3>
        <form id="admin-news-form" class="form-stack">
          <div class="grid-2">
            <div class="field">
              <label for="news-badge">Badge / Label</label>
              <input type="text" id="news-badge" name="badge" value="${escapeHtml(n.badge)}" required>
            </div>
            <div class="field">
              <label for="news-title">Überschrift</label>
              <input type="text" id="news-title" name="title" value="${escapeHtml(n.title)}" required>
            </div>
          </div>
          <div class="field">
            <label for="news-desc">Beschreibung</label>
            <textarea id="news-desc" name="description" required>${escapeHtml(n.description)}</textarea>
          </div>
          <div class="grid-2">
            <div class="field">
              <label for="news-date">Datum</label>
              <input type="text" id="news-date" name="dateLabel" value="${escapeHtml(n.dateLabel)}" required>
            </div>
            <div class="field">
              <label for="news-time">Uhrzeit</label>
              <input type="text" id="news-time" name="timeLabel" value="${escapeHtml(n.timeLabel)}" required>
            </div>
            <div class="field">
              <label for="news-loc">Ort</label>
              <input type="text" id="news-loc" name="locationLabel" value="${escapeHtml(n.locationLabel)}" required>
            </div>
            <div class="field">
              <label for="news-elig">Hinweis (z. B. Alter)</label>
              <input type="text" id="news-elig" name="eligibilityLabel" value="${escapeHtml(n.eligibilityLabel)}" required>
            </div>
          </div>
          <div>
            <button type="submit" class="btn btn--primary">News speichern</button>
          </div>
        </form>
      </div>
    `;

    document.getElementById('admin-news-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget as HTMLFormElement);
      content.newsProbe = {
        badge: String(fd.get('badge') || '').trim(),
        title: String(fd.get('title') || '').trim(),
        description: String(fd.get('description') || '').trim(),
        dateLabel: String(fd.get('dateLabel') || '').trim(),
        timeLabel: String(fd.get('timeLabel') || '').trim(),
        locationLabel: String(fd.get('locationLabel') || '').trim(),
        eligibilityLabel: String(fd.get('eligibilityLabel') || '').trim(),
      };
      commitLocal('News & Offene Probe wurden gespeichert!');
    });
  };

  /* ---- TAB 2: TOUREN '27 & '26 ---- */
  const renderTourTab = (panel: HTMLElement) => {
    const is2027 = activeTourSeason === '2027';
    const currentList = is2027 ? content.tour : content.tour2026;
    const defaultDate = is2027 ? '2027-01-15' : '2026-01-15';

    panel.innerHTML = `
      <div style="display: grid; gap: 1.5rem;">
        <div class="filter-bar" role="group" aria-label="Tour-Saison wählen" style="margin: 0;">
          <button type="button" class="filter-pill" data-admin-season="2027" aria-pressed="${is2027}">
            Tour 2027 (${content.tour.length})
          </button>
          <button type="button" class="filter-pill" data-admin-season="2026" aria-pressed="${!is2027}">
            Tour 2026 (${content.tour2026.length})
          </button>
        </div>

        <div class="card">
          <h3 style="text-transform: uppercase; font-size: var(--text-xl); margin-block-end: 1rem;">
            Neuen Termin zu Tour ${activeTourSeason} hinzufügen
          </h3>
          <form id="admin-tour-add" class="form-stack">
            <div class="grid-3">
              <div class="field">
                <label for="tour-date">Datum</label>
                <input type="date" id="tour-date" name="date" value="${defaultDate}" required>
              </div>
              <div class="field">
                <label for="tour-title">Veranstaltung</label>
                <input type="text" id="tour-title" name="title" placeholder="z. B. Guggentreffen" required>
              </div>
              <div class="field">
                <label for="tour-loc">Ort</label>
                <input type="text" id="tour-loc" name="location" placeholder="z. B. Wehr-Öflingen" required>
              </div>
            </div>
            <div class="grid-2" style="align-items: center;">
              <div class="field">
                <label for="tour-cat">Kategorie</label>
                <select id="tour-cat" name="category">
                  <option value="Auftritt">Auftritt</option>
                  <option value="Umzug">Umzug</option>
                  <option value="Ball">Ball</option>
                  <option value="Highlight">Highlight</option>
                </select>
              </div>
              <label style="display: flex; align-items: center; gap: 0.6rem; font-weight: 600; margin-block-start: 1.25rem;">
                <input type="checkbox" name="highlight" style="inline-size: 1.15rem; block-size: 1.15rem; accent-color: var(--brand-orange);">
                Als Highlight hervorheben
              </label>
            </div>
            <div>
              <button type="submit" class="btn btn--primary btn--sm">+ Termin hinzufügen</button>
            </div>
          </form>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <caption>Tourdaten ${activeTourSeason} (${currentList.length})</caption>
            <thead>
              <tr>
                <th scope="col">Datum</th>
                <th scope="col">Veranstaltung</th>
                <th scope="col">Ort</th>
                <th scope="col">Kategorie</th>
                <th scope="col">Aktion</th>
              </tr>
            </thead>
            <tbody>
              ${currentList
                .map(
                  (ev, idx) => `
                    <tr>
                      <th scope="row" class="tabular-nums">${escapeHtml(ev.dayLabel)}</th>
                      <td><strong>${escapeHtml(ev.title)}</strong>${ev.highlight ? ' ★' : ''}</td>
                      <td>${escapeHtml(ev.location)}</td>
                      <td>${escapeHtml(ev.category)}</td>
                      <td>
                        <button type="button" class="btn btn--outline-light btn--sm" data-del-tour="${idx}">
                          Entfernen
                        </button>
                      </td>
                    </tr>
                  `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    panel.querySelectorAll<HTMLButtonElement>('[data-admin-season]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTourSeason = btn.dataset.adminSeason === '2026' ? '2026' : '2027';
        render();
      });
    });

    document.getElementById('admin-tour-add')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget as HTMLFormElement);
      const dateStr = String(fd.get('date') || defaultDate);
      const [, mm, dd] = dateStr.split('-');
      const isJan = mm === '01';
      const newEvent: TourEvent = {
        id: `${dateStr}-${Date.now()}`,
        date: dateStr,
        dayLabel: `${dd}.${mm}.`,
        month: isJan ? 'jan' : 'feb',
        monthLabel: isJan ? 'Januar' : 'Februar',
        title: String(fd.get('title') || '').trim(),
        location: String(fd.get('location') || '').trim(),
        category: (String(fd.get('category') || 'Auftritt') as TourEvent['category']),
        highlight: fd.get('highlight') === 'on',
      };
      currentList.push(newEvent);
      currentList.sort((a, b) => a.date.localeCompare(b.date));
      commitLocal(`Termin „${newEvent.title}“ zu Tour ${activeTourSeason} hinzugefügt!`);
      render();
    });

    panel.querySelectorAll<HTMLButtonElement>('[data-del-tour]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.delTour);
        const removed = currentList.splice(idx, 1)[0];
        commitLocal(`Termin „${removed?.title || ''}“ aus Tour ${activeTourSeason} entfernt.`);
        render();
      });
    });
  };

  /* ---- TAB 3: REPERTOIRE ---- */
  const renderRepertoireTab = (panel: HTMLElement) => {
    panel.innerHTML = `
      <div style="display: grid; gap: 1.5rem;">
        <div class="card">
          <h3 style="text-transform: uppercase; font-size: var(--text-xl); margin-block-end: 1rem;">
            Neuen Song ins Repertoire aufnehmen
          </h3>
          <form id="admin-rep-add" class="form-stack">
            <div class="grid-2">
              <div class="field">
                <label for="rep-title">Titel</label>
                <input type="text" id="rep-title" name="title" placeholder="z. B. Narcotic" required>
              </div>
              <div class="field">
                <label for="rep-artist">Interpret</label>
                <input type="text" id="rep-artist" name="artist" placeholder="z. B. Liquido" required>
              </div>
            </div>
            <div>
              <button type="submit" class="btn btn--primary btn--sm">+ Song hinzufügen</button>
            </div>
          </form>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <caption>Repertoire ’26 (${content.repertoire.length} Titel)</caption>
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Titel</th>
                <th scope="col">Interpret</th>
                <th scope="col">Aktion</th>
              </tr>
            </thead>
            <tbody>
              ${content.repertoire
                .map(
                  (song, idx) => `
                    <tr>
                      <th scope="row" class="tabular-nums">${String(idx + 1).padStart(2, '0')}</th>
                      <td><strong>${escapeHtml(song.title)}</strong></td>
                      <td>${escapeHtml(song.artist)}</td>
                      <td>
                        <button type="button" class="btn btn--outline-light btn--sm" data-del-song="${idx}">
                          Entfernen
                        </button>
                      </td>
                    </tr>
                  `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById('admin-rep-add')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget as HTMLFormElement);
      const title = String(fd.get('title') || '').trim();
      const artist = String(fd.get('artist') || '').trim();
      content.repertoire.push({
        number: content.repertoire.length + 1,
        title,
        artist,
      });
      commitLocal(`Song „${title}“ hinzugefügt!`);
      render();
    });

    panel.querySelectorAll<HTMLButtonElement>('[data-del-song]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.delSong);
        const removed = content.repertoire.splice(idx, 1)[0];
        content.repertoire.forEach((s, i) => {
          s.number = i + 1;
        });
        commitLocal(`Song „${removed?.title || ''}“ entfernt.`);
        render();
      });
    });
  };

  /* ---- TAB 4: MITGLIEDER ---- */
  const renderMembersTab = (panel: HTMLElement) => {
    panel.innerHTML = `
      <div style="display: grid; gap: 1.5rem;">
        <div class="card">
          <h3 style="text-transform: uppercase; font-size: var(--text-xl); margin-block-end: 1rem;">
            Neues Mitglied anlegen
          </h3>
          <form id="admin-member-add" class="form-stack">
            <div class="grid-3">
              <div class="field">
                <label for="mem-name">Name</label>
                <input type="text" id="mem-name" name="name" placeholder="Vorname / Spitzname" required>
              </div>
              <div class="field">
                <label for="mem-reg">Register</label>
                <select id="mem-reg" name="register">
                  ${REGISTERS.map((r) => `<option value="${r.key}">${r.label}</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <label for="mem-img">Bildpfad (optional)</label>
                <input type="text" id="mem-img" name="image" placeholder="Leer = Vereinswappen">
              </div>
            </div>
            <div>
              <button type="submit" class="btn btn--primary btn--sm">+ Mitglied hinzufügen</button>
            </div>
          </form>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <caption>Mitgliederliste (${content.members.length})</caption>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Register</th>
                <th scope="col">Aktion</th>
              </tr>
            </thead>
            <tbody>
              ${content.members
                .map(
                  (m, idx) => `
                    <tr>
                      <th scope="row">${escapeHtml(m.name)}</th>
                      <td>${escapeHtml(m.registerLabel)}</td>
                      <td>
                        <button type="button" class="btn btn--outline-light btn--sm" data-del-member="${idx}">
                          Entfernen
                        </button>
                      </td>
                    </tr>
                  `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById('admin-member-add')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget as HTMLFormElement);
      const name = String(fd.get('name') || '').trim();
      const register = String(fd.get('register') || 'trompete') as RegisterKey;
      const regInfo = REGISTERS.find((r) => r.key === register);
      const customImg = String(fd.get('image') || '').trim();
      content.members.push({
        name,
        register,
        registerLabel: regInfo?.label || register,
        image: customImg || 'media/brand/crest.jpg',
        isPlaceholder: !customImg,
      });
      commitLocal(`Mitglied „${name}“ hinzugefügt!`);
      render();
    });

    panel.querySelectorAll<HTMLButtonElement>('[data-del-member]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.delMember);
        const removed = content.members.splice(idx, 1)[0];
        commitLocal(`Mitglied „${removed?.name || ''}“ entfernt.`);
        render();
      });
    });
  };

  /* ---- TAB 5: VORSTANDSCHAFT ---- */
  const renderBoardTab = (panel: HTMLElement) => {
    panel.innerHTML = `
      <div class="card">
        <h3 style="text-transform: uppercase; font-size: var(--text-xl); margin-block-end: 1rem;">
          Vorstandschaft &amp; Kontakte bearbeiten
        </h3>
        <form id="admin-board-form" class="form-stack">
          ${content.board
            .map(
              (b, idx) => `
                <div class="grid-3" style="padding-block-end: 0.9rem; border-block-end: 1px solid var(--surface-border-light);">
                  <div class="field">
                    <label for="board-role-${idx}">Amt</label>
                    <input type="text" id="board-role-${idx}" name="role_${idx}" value="${escapeHtml(b.role)}" required>
                  </div>
                  <div class="field">
                    <label for="board-name-${idx}">Name</label>
                    <input type="text" id="board-name-${idx}" name="name_${idx}" value="${escapeHtml(b.name)}" required>
                  </div>
                  <div class="field">
                    <label for="board-mail-${idx}">E-Mail (optional)</label>
                    <input type="email" id="board-mail-${idx}" name="email_${idx}" value="${escapeHtml(b.email || '')}">
                  </div>
                </div>
              `
            )
            .join('')}
          <div>
            <button type="submit" class="btn btn--primary">Vorstandschaft speichern</button>
          </div>
        </form>
      </div>
    `;

    document.getElementById('admin-board-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget as HTMLFormElement);
      content.board = content.board.map((b, idx) => {
        const email = String(fd.get(`email_${idx}`) || '').trim();
        return {
          ...b,
          role: String(fd.get(`role_${idx}`) || b.role).trim(),
          name: String(fd.get(`name_${idx}`) || b.name).trim(),
          email: email || undefined,
        };
      });
      commitLocal('Vorstandschaft wurde aktualisiert!');
    });
  };

  /* ---- TAB 6: PUBLISH & BACKUP ---- */
  const renderPublishTab = (panel: HTMLElement) => {
    panel.innerHTML = `
      <div class="grid-2" style="align-items: start;">
        <div class="card">
          <span class="eyebrow">Sicherung &amp; Import</span>
          <h3 style="text-transform: uppercase; font-size: var(--text-xl);">Daten exportieren oder importieren</h3>
          <p style="color: var(--ink-on-light-muted); font-size: var(--text-sm);">
            Exportiere deine aktuellen Inhalte als JSON-Datei zur Sicherung oder zum Teilen mit dem Webmaster.
          </p>
          <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; margin-block: 1.25rem;">
            <button type="button" id="admin-export-json" class="btn btn--primary btn--sm">⬇ JSON-Backup herunterladen</button>
            <button type="button" id="admin-reset" class="btn btn--outline-light btn--sm">↺ Auf Standard zurücksetzen</button>
          </div>
          <div class="field">
            <label for="admin-import-file">JSON-Backup wiederherstellen</label>
            <input type="file" id="admin-import-file" accept="application/json">
          </div>
        </div>

        <div class="card card--dark">
          <span class="eyebrow">Automatisches Deployment</span>
          <h3 style="text-transform: uppercase; font-size: var(--text-xl);">Für alle Besucher live schalten</h3>
          <p style="color: var(--ink-on-dark-muted); font-size: var(--text-sm);">
            Auf GitHub Pages werden Änderungen aus dem Admin-Bereich zunächst lokal in deinem Browser
            gespeichert. Mit einem GitHub Personal Access Token (<code>Contents: Read &amp; Write</code>
            auf <code>Niclas85/rhy-wehra-schraenzer</code>) kannst du die Daten direkt ins Repository
            speichern – GitHub Actions baut die Seite dann automatisch in ca. 30 Sekunden neu!
          </p>
          <form id="admin-gh-publish" class="form-stack" style="margin-block-start: 1rem;">
            <div class="field">
              <label for="gh-token" style="color: #fff;">GitHub Token (wird nicht gespeichert)</label>
              <input type="password" id="gh-token" name="token" placeholder="github_pat_..." required>
            </div>
            <button type="submit" class="btn btn--brass btn--sm">Jetzt auf GitHub Pages veröffentlichen</button>
          </form>
        </div>
      </div>
    `;

    document.getElementById('admin-export-json')?.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `rws-content-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.append(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setFeedback('JSON-Backup wurde heruntergeladen.');
    });

    document.getElementById('admin-reset')?.addEventListener('click', () => {
      content = resetSiteContent();
      setFeedback('Alle lokalen Änderungen wurden auf den Standardstand zurückgesetzt.');
      render();
    });

    document.getElementById('admin-import-file')?.addEventListener('change', async (e) => {
      const input = e.currentTarget as HTMLInputElement;
      const file = input.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text) as EditableSiteContent;
        if (parsed.tour && parsed.repertoire && parsed.members) {
          content = parsed;
          commitLocal('JSON-Backup erfolgreich importiert und gespeichert!');
          render();
        }
      } catch {
        setFeedback('Fehler: Die ausgewählte Datei ist kein gültiges RWS-JSON-Backup.');
      }
    });

    document.getElementById('admin-gh-publish')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget as HTMLFormElement);
      const token = String(fd.get('token') || '').trim();
      if (!token) return;

      setFeedback('Verbinde mit GitHub Repository Niclas85/rhy-wehra-schraenzer…');
      try {
        const apiUrl =
          'https://api.github.com/repos/Niclas85/rhy-wehra-schraenzer/contents/public/cms-content.json';
        let sha: string | undefined;
        const existing = await fetch(apiUrl, {
          headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' },
        });
        if (existing.ok) {
          const meta = (await existing.json()) as { sha?: string };
          sha = meta.sha;
        }
        const jsonString = JSON.stringify(content, null, 2);
        const encoded = btoa(unescape(encodeURIComponent(jsonString)));
        const res = await fetch(apiUrl, {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/vnd.github+json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: 'chore(cms): Inhalte über Admin-Bereich (Johannes) aktualisiert',
            content: encoded,
            ...(sha ? { sha } : {}),
          }),
        });
        if (!res.ok) {
          throw new Error(`GitHub API Status ${res.status}`);
        }
        setFeedback(
          'Erfolgreich an GitHub übermittelt! Die Live-Website wird jetzt automatisch in ca. 30 Sekunden neu veröffentlicht.'
        );
      } catch (err) {
        setFeedback(
          `Veröffentlichung fehlgeschlagen (${err instanceof Error ? err.message : 'Unbekannter Fehler'}). Bitte prüfe das Token.`
        );
      }
    });
  };

  render();
}
