// Clips. Three behaviours, all from the files in public/clips/:
//   1. The lead clip on a page buffers after load and plays silently in its frame.
//   2. With a mouse, pointing at any clip plays a silent preview in place.
//   3. Tapping a clip plays it with sound and controls. One clip plays at a time.
// A clip without a local file falls back to TikTok's player, loaded only on tap.

interface Playing {
  frame: HTMLElement;
  button: HTMLButtonElement;
}

let playing: Playing | null = null;
let hoverTimer: number | undefined;
const live = new Map<HTMLElement, HTMLVideoElement>();

const saveData = () => (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
const stillMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
const frameOf = (button: Element) => button.closest<HTMLElement>('[data-clip-frame]');

/** Start a silent, looping preview under the play button. */
function preview(button: HTMLButtonElement) {
  const frame = frameOf(button);
  const file = button.dataset.file;
  if (!frame || !file || live.has(frame) || playing?.frame === frame) return;

  const video = document.createElement('video');
  video.className = 'clip__live';
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = 'auto';
  video.setAttribute('aria-hidden', 'true');
  video.tabIndex = -1;
  video.src = file;
  video.addEventListener(
    'playing',
    () => {
      if (live.get(frame) === video) frame.classList.add('is-live');
    },
    { once: true },
  );
  frame.prepend(video);
  live.set(frame, video);
  video.play().catch(() => {});
}

function endPreview(frame: HTMLElement) {
  const video = live.get(frame);
  if (!video) return;
  video.pause();
  video.remove();
  live.delete(frame);
  frame.classList.remove('is-live');
}

function stop() {
  if (!playing) return;
  const { frame, button } = playing;
  // A video keeps playing its sound after it leaves the page unless it is paused first.
  frame.querySelector('video')?.pause();
  frame.replaceChildren(button);
  playing = null;
}

function play(button: HTMLButtonElement) {
  const frame = frameOf(button);
  if (!frame) return;
  stop();

  const { clip: id, file, title = 'EJAYreels clip' } = button.dataset;
  let media: HTMLElement;

  if (file) {
    // Reuse the preview if one is running: it is already buffered.
    const video = live.get(frame) ?? document.createElement('video');
    live.delete(frame);
    frame.classList.remove('is-live');
    video.className = '';
    video.removeAttribute('aria-hidden');
    video.removeAttribute('tabindex');
    if (!video.getAttribute('src')) video.src = file;
    video.currentTime = 0;
    video.muted = false;
    video.loop = true;
    video.controls = true;
    video.playsInline = true;
    video.setAttribute('aria-label', title);
    media = video;
  } else {
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.tiktok.com/player/v1/${id}?autoplay=1&loop=1&rel=0&description=0&music_info=0`;
    iframe.title = title;
    iframe.allow = 'autoplay; fullscreen; encrypted-media';
    iframe.allowFullscreen = true;
    media = iframe;
  }

  frame.replaceChildren(media);
  playing = { frame, button };
  if (media instanceof HTMLVideoElement) media.play().catch(() => {});
  media.focus?.();
}

document.addEventListener('click', (event) => {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>('button[data-clip]');
  if (button) play(button);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') stop();
});

// Mouse only: point at a clip to preview it, move away to put the cover back.
document.addEventListener(
  'pointerenter',
  (event) => {
    const target = event.target as HTMLElement;
    if (!target.matches?.('button[data-clip]') || !canHover() || stillMotion()) return;
    const button = target as HTMLButtonElement;
    window.clearTimeout(hoverTimer);
    hoverTimer = window.setTimeout(() => preview(button), 160);
  },
  true,
);

document.addEventListener(
  'pointerleave',
  (event) => {
    const target = event.target as HTMLElement;
    if (!target.matches?.('button[data-clip]')) return;
    window.clearTimeout(hoverTimer);
    const frame = frameOf(target);
    // The lead clip keeps its preview; hover previews end when the pointer leaves.
    if (frame && !target.hasAttribute('data-preload')) endPreview(frame);
  },
  true,
);

// Lead clip: start its silent preview once the page has settled. Skipped for visitors who
// have asked for less motion or less data.
function startLead() {
  if (saveData() || stillMotion()) return;
  document.querySelectorAll<HTMLButtonElement>('button[data-preload][data-file]').forEach(preview);
}

document.addEventListener('astro:page-load', () => {
  if (document.readyState === 'complete') startLead();
  else window.addEventListener('load', startLead, { once: true });
});

// Leaving a page: stop sound and forget the old page's frames.
document.addEventListener('astro:before-swap', () => {
  stop();
  live.forEach((video) => video.pause());
  live.clear();
});
