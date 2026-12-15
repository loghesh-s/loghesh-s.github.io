// Small, dependency-free behaviours for the whole page.

declare global {
  interface Window {
    __siteReady?: boolean;
  }
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* Entrance motion: each [data-reveal] block fades its children in, one after another. */
function setupReveal() {
  const blocks = document.querySelectorAll<HTMLElement>('[data-reveal]');
  blocks.forEach((block) => {
    Array.from(block.children).forEach((child, i) => {
      (child as HTMLElement).style.setProperty('--i', String(i));
    });
  });

  if (!('IntersectionObserver' in window)) {
    blocks.forEach((b) => b.classList.add('is-in'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  blocks.forEach((b) => io.observe(b));
}

/* Header: tone step once the page scrolls, and a menu button on small screens. */
function setupHeader() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;

  // Scrolled state, and the thin reading-progress line along the header's foot.
  const bar = header.querySelector<HTMLElement>('[data-progress]');
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar?.style.setProperty('--p', String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
  };
  onScroll();
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    },
    { passive: true },
  );
  window.addEventListener('resize', onScroll, { passive: true });

  // The menu marks the section currently on screen.
  const navLinks = Array.from(header.querySelectorAll<HTMLAnchorElement>('[data-nav]'));
  const sections = navLinks
    .map((l) => document.getElementById(l.dataset.nav!))
    .filter((s): s is HTMLElement => Boolean(s));
  if ('IntersectionObserver' in window && sections.length) {
    const visible = new Map<string, number>();
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
        let current = '';
        let best = 0;
        visible.forEach((ratio, id) => {
          if (ratio > best) {
            best = ratio;
            current = id;
          }
        });
        navLinks.forEach((l) => {
          if (l.dataset.nav === current) l.setAttribute('aria-current', 'true');
          else l.removeAttribute('aria-current');
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.01, 0.5, 1] },
    );
    sections.forEach((s) => spy.observe(s));
  }

  const button = header.querySelector<HTMLButtonElement>('[data-menu-button]');
  const list = header.querySelector<HTMLElement>('[data-menu]');
  if (!button || !list) return;

  button.hidden = false;
  header.classList.add('has-menu');

  const close = () => {
    button.setAttribute('aria-expanded', 'false');
    header.classList.remove('menu-open');
  };

  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    header.classList.toggle('menu-open', open);
  });

  list.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) close();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('menu-open')) {
      close();
      button.focus();
    }
  });
}

/* Time in each role, kept current without rebuilding the site. */
function monthsBetween(start: string, end: string | null) {
  const [sy, sm] = start.split('-').map(Number);
  const now = new Date();
  const [ey, em] = end ? end.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1];
  return (ey - sy) * 12 + (em - sm) + 1;
}

function formatMonths(total: number) {
  const y = Math.floor(total / 12);
  const m = total % 12;
  const parts = [];
  if (y) parts.push(`${y} ${y === 1 ? 'yr' : 'yrs'}`);
  if (m) parts.push(`${m} ${m === 1 ? 'mo' : 'mos'}`);
  return parts.join(' ') || '1 mo';
}

function setupDurations() {
  document.querySelectorAll<HTMLElement>('[data-duration-start]').forEach((el) => {
    const start = el.dataset.durationStart!;
    const end = el.dataset.durationEnd || null;
    el.textContent = formatMonths(monthsBetween(start, end));
  });
  // Timeline bars: keep each width in proportion to the months, up to today.
  document.querySelectorAll<HTMLElement>('[data-grow-start]').forEach((el) => {
    el.style.flexGrow = String(monthsBetween(el.dataset.growStart!, el.dataset.growEnd || null));
  });
}

setupReveal();
setupHeader();
setupDurations();
window.__siteReady = true;

reducedMotion.addEventListener?.('change', () => {
  document.querySelectorAll('[data-reveal]').forEach((b) => b.classList.add('is-in'));
});

export {};
