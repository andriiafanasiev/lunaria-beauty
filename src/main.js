import './style.css';
import { applyDict, langSwitch, t, lang } from './lib/i18n.js';
import { uk } from './uk.js';
import { categories, services, masters, img, price, duration } from './data.js';
import { initUI } from './lib/ui.js';
import { initMotion, gsap, reduced, finePointer } from './lib/motion.js';
import { initBooking } from './booking.js';

// Language first, so split headings measure the final text
applyDict(uk);

const L = (en, ukText) => (lang === 'uk' ? ukText : en);

// Services list (with a photo that follows the cursor on desktop)
const servicesEl = document.querySelector('[data-services]');
servicesEl.innerHTML = categories
  .map(
    (c, i) => `
  <li>
    <a href="#prices" class="service-row group" data-photo="${c.photo}" data-price-cat="${c.id}">
      <span class="font-display text-lg text-moon md:text-xl">0${i + 1}</span>
      <span class="s-name">${t(c.short)}</span>
      <span class="col-span-3 col-start-2 max-w-md text-[15px] leading-relaxed text-pearl/60 md:col-span-1 md:col-start-3 md:row-start-1">${t(c.text)}</span>
      <span class="hidden text-right md:block"><span class="block text-xs text-pearl/50">${L('from', 'від')}</span><span class="font-display text-3xl">${price(c.from)}</span></span>
      <span class="s-thumb col-start-3 row-start-1"><img src="${img(c.photo, 160, 160)}" alt="" class="size-full object-cover" loading="lazy" /></span>
    </a>
  </li>`,
  )
  .join('');

// Marquee words
const words = services.filter((_, i) => i % 2 === 0).map((s) => t(s.name));
document.querySelectorAll('[data-marquee]').forEach((track) => {
  track.innerHTML = words.map((w) => `<span>${w}</span><span class="star">✦</span>`).join('');
});

// Team
document.querySelector('[data-team]').innerHTML = masters
  .map(
    (m) => `
  <article class="member">
    <div class="m-photo"><img src="${img(m.photo, 600, 800)}" alt="${t(m.name)}, ${t(m.role).toLowerCase()}" loading="lazy" /></div>
    <h3 class="mt-5 font-display text-[1.9rem] leading-none">${t(m.name)}</h3>
    <p class="mt-2 text-sm text-ink/60">${t(m.role)}, ${m.years} ${L('years', 'років')}</p>
    <button type="button" class="mt-4 text-sm font-semibold text-moon-deep underline decoration-current/30 underline-offset-4 hover:decoration-current" data-book-master="${m.id}">${L('Book with', 'Записатися до')} ${t(m.name).split(' ')[0]}</button>
  </article>`,
  )
  .join('');

// Price tabs
const tabsEl = document.querySelector('[data-price-tabs]');
const panelsEl = document.querySelector('[data-price-panels]');
tabsEl.innerHTML = categories
  .map((c, i) => `<button type="button" role="tab" id="tab-${c.id}" aria-controls="panel-${c.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" class="chip" data-photo="${c.photo}">${t(c.name)}</button>`)
  .join('');
panelsEl.innerHTML = categories
  .map(
    (c, i) => `
  <div role="tabpanel" id="panel-${c.id}" aria-labelledby="tab-${c.id}" ${i ? 'hidden' : ''}>
    <ul class="border-t border-ink/12">
      ${services
        .filter((s) => s.cat === c.id)
        .map(
          (s) => `<li class="price-row">
            <span class="p-name">${t(s.name)}</span>
            <span class="font-display text-[1.7rem]">${price(s.price)}</span>
            <span class="text-sm text-ink/50">${duration(s.time)}</span>
            <a class="p-book justify-self-end" href="?service=${encodeURIComponent(s.name.en)}#book">${L('Book', 'Записатися')} →</a>
          </li>`,
        )
        .join('')}
    </ul>
  </div>`,
  )
  .join('');

initUI();
langSwitch();
initBooking();
initMotion();

// Price photo follows the selected tab
const pricePhoto = document.querySelector('[data-price-photo]');
document.querySelector('[data-tabs]').addEventListener('tabchange', (e) => {
  pricePhoto.style.opacity = 0;
  setTimeout(() => {
    pricePhoto.src = img(e.detail.dataset.photo, 700, 520);
    pricePhoto.onload = () => (pricePhoto.style.opacity = 1);
  }, 250);
});

// Service rows open the matching price tab
servicesEl.addEventListener('click', (e) => {
  const row = e.target.closest('[data-price-cat]');
  if (row) document.getElementById(`tab-${row.dataset.priceCat}`)?.click();
});

// Floating photo over the services list (desktop)
const float = document.querySelector('.service-float');
if (finePointer && !reduced && float) {
  const fimg = float.querySelector('img');
  const xTo = gsap.quickTo(float, 'x', { duration: 0.6, ease: 'power3' });
  const yTo = gsap.quickTo(float, 'y', { duration: 0.6, ease: 'power3' });
  servicesEl.addEventListener('pointermove', (e) => {
    xTo(e.clientX + 32);
    yTo(e.clientY - 160);
  });
  servicesEl.querySelectorAll('[data-photo]').forEach((row) =>
    row.addEventListener('pointerenter', () => {
      fimg.src = img(row.dataset.photo, 520, 650);
      float.classList.add('is-on');
    }),
  );
  servicesEl.addEventListener('pointerleave', () => float.classList.remove('is-on'));
}

// Hero entrance
const heroIn = document.querySelectorAll('.hero-in');
if (reduced) heroIn.forEach((el) => (el.style.opacity = 1));
else {
  gsap.to(heroIn, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.12, delay: 0.5 });
  gsap.from('.hero-photo', { clipPath: 'inset(100% 0 0 0 round 999px 999px 28px 28px)', duration: 1.6, ease: 'expo.inOut', delay: 0.2 });
  gsap.from('.hero-photo img', { scale: 1.3, duration: 2, ease: 'expo.out', delay: 0.4 });
  gsap.from('.badge', { scale: 0, rotate: -90, duration: 1.2, ease: 'back.out(1.6)', delay: 1.1 });
}
