import './style.css';
import { categories, masters, img, price } from './data.js';
import { initMotion, gsap, reduced, finePointer, horizontalScroll, cursor, SplitText } from './lib/motion.js';
import { initUI } from './lib/ui.js';
import { initBooking } from './booking.js';

// Services list rendered from data, each row links to its block on the price page
const svcList = document.querySelector('#svc-list');
svcList.innerHTML = categories
  .map(
    (c) => `
    <li>
      <a href="prices.html#${c.id}" class="svc-row group grid grid-cols-[1fr_auto] items-center gap-4 border-b border-ink/12 py-5 md:grid-cols-[1fr_auto_auto] md:py-8" data-photo="${c.photo}" data-cursor="Ціни">
        <span class="font-display text-[clamp(1.4rem,5.6vw,3.6rem)] leading-none tracking-tight transition-transform duration-500 md:group-hover:translate-x-4">${c.name}</span>
        <img src="${img(c.photo, 200, 200)}" alt="" loading="lazy" class="size-16 rounded-xl object-cover md:hidden" />
        <span class="hidden text-lg md:block">від ${price(c.from)}</span>
        <span class="col-span-2 -mt-2 text-sm text-ink/60 md:hidden">від ${price(c.from)}</span>
      </a>
    </li>`,
  )
  .join('');

// Team
document.querySelector('#team-track').innerHTML = masters
  .map(
    (m) => `
    <article class="team-card w-[78vw] max-w-[340px] sm:w-[340px]">
      <div class="overflow-hidden rounded-3xl"><img src="${img(m.photo, 700, 875)}" alt="${m.name}" loading="lazy" class="aspect-[4/5] w-full object-cover" /></div>
      <h3 class="mt-4 font-display text-xl">${m.name}</h3>
      <p class="mt-1 text-sm text-ink/60">${m.role}, ${m.years} років досвіду</p>
      <button type="button" data-book-master="${m.id}" class="mt-4 rounded-full border border-ink/20 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-ink hover:text-paper">Записатися до майстра</button>
    </article>`,
  )
  .join('');

initUI();
initMotion();
initBooking();
cursor();
horizontalScroll(document.querySelector('#lookbook'), document.querySelector('#lookbook-track'));

// Floating preview image for the services list (desktop only)
if (finePointer && !reduced) {
  const preview = document.querySelector('.svc-preview');
  const pimg = preview.querySelector('img');
  const xTo = gsap.quickTo(preview, 'x', { duration: 0.5, ease: 'power3' });
  const yTo = gsap.quickTo(preview, 'y', { duration: 0.5, ease: 'power3' });
  svcList.addEventListener('pointermove', (e) => {
    xTo(e.clientX + 24);
    yTo(e.clientY - 160);
  });
  svcList.querySelectorAll('.svc-row').forEach((row) => {
    row.addEventListener('pointerenter', () => {
      pimg.src = img(row.dataset.photo, 520, 650);
      preview.classList.add('is-on');
    });
    row.addEventListener('pointerleave', () => preview.classList.remove('is-on'));
  });
}

// Hero: one orchestrated entrance, then the photo and wordmark drift apart on scroll
if (!reduced) {
  const word = document.querySelector('.wordmark');
  const chars = SplitText.create(word, { type: 'chars', charsClass: 'char' }).chars;
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.fromTo('.hero-media', { clipPath: 'inset(12% 8% 12% 8% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.6, ease: 'expo.inOut' })
    .from('.hero-media img', { scale: 1.3, duration: 2.2 }, 0)
    .from(chars, { yPercent: 105, duration: 1.3, stagger: 0.05 }, 0.6)
    .from('.hero-fade', { opacity: 0, y: 20, duration: 1, stagger: 0.1 }, 1)
    .from('[data-header] > *', { opacity: 0, duration: 1 }, 1);

  gsap.to('.hero-media img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to(word, { yPercent: -40, ease: 'none', scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true } });
}

// Gift certificate preview updates with the chosen amount
const giftAmount = document.querySelector('#gift-amount');
document.querySelectorAll('input[name="gift"]').forEach((r) =>
  r.addEventListener('change', () => {
    giftAmount.textContent = Number(r.value).toLocaleString('uk-UA') + ' ₴';
    if (!reduced) gsap.fromTo('#gift-card', { rotate: -6, scale: 0.96 }, { rotate: -3, scale: 1, duration: 0.8, ease: 'elastic.out(1, 0.5)' });
  }),
);
