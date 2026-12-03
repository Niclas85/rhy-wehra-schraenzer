/**
 * DSGVO-friendly 2-click facades for YouTube (youtube-nocookie.com) and Google Maps.
 * Zero external requests or third-party cookies are triggered before explicit user consent.
 */

export function initMediaFacades(root: ParentNode = document): void {
  root.querySelectorAll<HTMLButtonElement>('[data-youtube-load]').forEach((btn) => {
    if (btn.dataset.bound === 'true') return;
    btn.dataset.bound = 'true';

    btn.addEventListener('click', () => {
      const container = btn.closest<HTMLElement>('.media-facade');
      const videoId = btn.dataset.youtubeLoad;
      const title = btn.dataset.youtubeTitle || 'YouTube Video';
      if (!container || !videoId) return;

      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
      iframe.title = title;
      iframe.allow =
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';

      container.innerHTML = '';
      container.append(iframe);
      iframe.focus();
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-map-load]').forEach((btn) => {
    if (btn.dataset.bound === 'true') return;
    btn.dataset.bound = 'true';

    btn.addEventListener('click', () => {
      const container = btn.closest<HTMLElement>('.media-facade');
      const src = btn.dataset.mapLoad;
      const title = btn.dataset.mapTitle || 'Standortkarte Probelokal';
      if (!container || !src) return;

      const iframe = document.createElement('iframe');
      iframe.src = src;
      iframe.title = title;
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      iframe.allowFullscreen = true;

      container.innerHTML = '';
      container.append(iframe);
    });
  });
}
