import './style.css';
import { applyDict, langSwitch, t, lang } from './lib/i18n.js';
import { uk } from './uk.js';
import { categories, services, masters, img, price, duration } from './data.js';
import { initUI } from './lib/ui.js';
import { initMotion, gsap, reduced, finePointer } from './lib/motion.js';
import { initBooking } from './booking.js';

applyDict(uk);
const L = (en, ukText) => (lang === 'uk' ? ukText : en);

// Services: one row per category, opening into its price list
document.querySelector('[data-services-list]').innerHTML = categories
  .map(
    (c) => `
  <div class="svc" data-photo="${c.photo}">
    <h3><button type="button" class="svc-head" aria-expanded="false" aria-controls="svc-${c.id}">
      <span class="svc-name">${t(c.name)}</span>
      <span class="svc-text">${t(c.text)}</span>
      <span class="svc-from">${L('from', 'від')} ${price(c.from)}</span>
      <span class="acc-icon" aria-hidden="true">+</span>
    </button></h3>
    <div id="svc-${c.id}" class="acc-region"><div>
      <div class="grid gap-6 pb-10 lg:grid-cols-12 lg:gap-8">
        <img src="${img(c.photo, 700, 500)}" alt="" class="aspect-[7/5] w-full rounded-[20px] object-cover lg:hidden" loading="lazy" />
        <div class="lg:col-span-7 lg:col-start-6">
          ${services
            .filter((s) => s.cat === c.id)
            .map((s) => `<div class="svc-row"><span>${t(s.name)}</span><span class="text-sm text-espresso/55">${duration(s.time)}</span><span class="flex items-center gap-5"><span class="font-medium">${price(s.price)}</span><a href="?service=${encodeURIComponent(s.name.en)}${lang === 'uk' ? '&lang=uk' : ''}#book" aria-label="${L('Book', 'Записатися')}: ${t(s.name)}">${L('Book', 'Записатися')}</a></span></div>`)
            .join('')}
        </div>
      </div>
    </div></div>
  </div>`,
  )
  .join('');

// A photo follows the cursor over the category names (desktop only)
const float = document.querySelector('[data-svc-float]');
if (finePointer && !reduced && float) {
  const fimg = float.querySelector('img');
  const xTo = gsap.quickTo(float, 'x', { duration: 0.6, ease: 'power3' });
  const yTo = gsap.quickTo(float, 'y', { duration: 0.6, ease: 'power3' });
  document.querySelectorAll('.svc-head').forEach((head) => {
    const photo = head.closest('.svc').dataset.photo;
    head.addEventListener('mouseenter', () => {
      if (head.getAttribute('aria-expanded') === 'true') return;
      fimg.src = img(photo, 520, 650);
      float.classList.add('is-on');
    });
    head.addEventListener('mouseleave', () => float.classList.remove('is-on'));
    head.addEventListener('click', () => float.classList.remove('is-on'));
    head.addEventListener('mousemove', (e) => {
      xTo(e.clientX + 30);
      yTo(e.clientY - 170);
    });
  });
}

// Team. Ukrainian needs the genitive for "book with ..."
const GEN = { alina: 'Аліни', olia: 'Олі', marko: 'Марка', iia: 'Ії', daryna: 'Дарини' };
document.querySelector('[data-team]').innerHTML = masters
  .map(
    (m) => `
  <article class="master">
    <figure><img src="${img(m.photo, 640, 800)}" alt="${t(m.name)}" loading="lazy" /></figure>
    <h3 class="mt-5 font-display text-[1.7rem] leading-tight">${t(m.name)}</h3>
    <p class="mt-1 text-espresso/60">${t(m.role)}, ${m.years} ${L('years', 'років')}</p>
    <button type="button" class="link mt-4 text-[15px] font-medium text-plum" data-book-master="${m.id}">${L(`Book with ${t(m.name).split(' ')[0]}`, `Записатися до ${GEN[m.id]}`)}</button>
  </article>`,
  )
  .join('');

// Work
const work = [
  ['1779350676620-fde279b1d023', { en: 'Sleek bob, seen from behind', uk: 'Гладке каре, вигляд зі спини' }],
  ['1546877625-cb8c71916608', { en: 'Long brunette hair after a blow-dry', uk: 'Довге каштанове волосся після укладки' }],
  ['1610992015762-45dca7fa3a85', { en: 'Soft pink gel manicure', uk: 'Ніжно-рожевий манікюр з покриттям' }],
  ['1487412947147-5cebf100ffc2', { en: 'Make-up artist applying lipstick with a brush', uk: 'Візажистка наносить помаду пензлем' }],
  ['1512084747998-038941f49b84', { en: 'Blonde hair in the wind', uk: 'Світле волосся розвівається на вітрі' }],
];
document.querySelector('[data-work]').innerHTML = work
  .map(([id, alt], i) => `<figure><img src="${img(id, i === 0 ? 1000 : 600, i === 0 ? 1250 : 750)}" alt="${t(alt)}" loading="lazy" /></figure>`)
  .join('');

initUI();
langSwitch();
initBooking();
initMotion();

if (!reduced) {
  gsap.to('.hero-in', { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.12, delay: 0.2 });
  gsap.from('.hero-arch', { clipPath: 'inset(100% 0 0 0 round 999px 999px 24px 24px)', duration: 1.6, ease: 'expo.inOut', delay: 0.4 });
  gsap.from('.hero-arch img', { scale: 1.3, duration: 2, ease: 'expo.out', delay: 0.5 });
  gsap.from('.inline-photo', { width: 0, duration: 1.2, ease: 'expo.out', stagger: 0.2, scrollTrigger: { trigger: '.statement', start: 'top 75%' } });
} else document.querySelectorAll('.hero-in').forEach((el) => (el.style.opacity = 1));
