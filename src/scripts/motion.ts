// Scroll entrances. Each .reveal element rises into place once, the first time it is seen.
// Runs again after every page change, because pages swap without a full reload.

let observer: IntersectionObserver | undefined;

function watch() {
  document.documentElement.classList.add('js');
  observer?.disconnect();
  const items = document.querySelectorAll<HTMLElement>('.reveal:not(.is-in)');

  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach((item) => item.classList.add('is-in'));
    return;
  }

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  items.forEach((item) => observer!.observe(item));
}

// The class that hides .reveal elements must survive the page swap, or they flash.
document.addEventListener('astro:after-swap', () => document.documentElement.classList.add('js'));
document.addEventListener('astro:page-load', watch);
