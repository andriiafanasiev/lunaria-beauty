import './style.css';
import { categories, services, img, price, duration } from './data.js';
import { initMotion } from './lib/motion.js';
import { initUI } from './lib/ui.js';

const list = document.querySelector('#price-list');
const nav = document.querySelector('#cat-nav');
const search = document.querySelector('#search');
const empty = document.querySelector('#empty');

nav.innerHTML = categories
  .map((c) => `<a href="#${c.id}" class="chip whitespace-nowrap" data-nav="${c.id}">${c.short}</a>`)
  .join('');

list.innerHTML = categories
  .map(
    (c) => `
  <section id="${c.id}" class="scroll-mt-36 grid gap-6 border-t border-ink/12 py-10 md:grid-cols-12 md:gap-8 md:py-16" data-cat-section>
    <div class="md:col-span-4">
      <h2 class="font-display text-3xl tracking-tight md:text-4xl">${c.name}</h2>
      <div data-reveal class="mt-6 hidden overflow-hidden rounded-3xl md:block">
        <img src="${img(c.photo, 700, 560)}" alt="" loading="lazy" class="aspect-[5/4] w-full object-cover" />
      </div>
    </div>
    <ul class="md:col-span-8">
      ${services
        .filter((s) => s.cat === c.id)
        .map(
          (s) => `
        <li class="price-row grid grid-cols-[1fr_auto] items-start gap-x-4 gap-y-1 border-b border-ink/10 py-5" data-search="${s.name.toLowerCase()} ${c.name.toLowerCase()}">
          <h3 class="text-lg font-semibold">${s.name}</h3>
          <p class="text-lg font-semibold">від ${price(s.price)}</p>
          <p class="text-sm text-ink/60">${duration(s.time)}${s.note ? `. ${s.note}` : ''}</p>
          <a href="./?service=${encodeURIComponent(s.name)}#booking" class="row-span-1 self-center justify-self-end rounded-full border border-ink/20 px-4 py-2 text-sm font-semibold transition-colors hover:bg-ink hover:text-paper">Записатися</a>
        </li>`,
        )
        .join('')}
    </ul>
  </section>`,
  )
  .join('');

// Search filters rows and hides empty categories
search.addEventListener('input', () => {
  const q = search.value.trim().toLowerCase();
  let shown = 0;
  list.querySelectorAll('[data-cat-section]').forEach((sec) => {
    let n = 0;
    sec.querySelectorAll('.price-row').forEach((row) => {
      const hit = !q || row.dataset.search.includes(q);
      row.hidden = !hit;
      n += hit;
    });
    sec.hidden = n === 0;
    shown += n;
  });
  empty.hidden = shown > 0;
});

// Highlight the category in view
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      nav.querySelectorAll('[data-nav]').forEach((a) => a.setAttribute('aria-pressed', String(a.dataset.nav === e.target.id)));
      const chip = nav.querySelector(`[data-nav="${e.target.id}"]`);
      if (chip) nav.scrollTo({ left: chip.offsetLeft - nav.clientWidth / 2 + chip.clientWidth / 2, behavior: 'smooth' });
    }),
  { rootMargin: '-45% 0px -50% 0px' },
);
list.querySelectorAll('[data-cat-section]').forEach((s) => io.observe(s));

initUI();
initMotion();
