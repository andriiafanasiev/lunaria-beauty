// Four-step booking: service, stylist, date and time, contacts. Demo only, nothing is sent.
import { categories, services, masters, img, price, duration, locale } from './data.js';
import { t, lang } from './lib/i18n.js';

const L = (en, uk) => (lang === 'uk' ? uk : en);
import { gsap, reduced, scrollToTarget } from './lib/motion.js';

const DAYS = 14;
const HOURS = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'];
const weekday = new Intl.DateTimeFormat(locale, { weekday: 'short' });
const dayMonth = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long' });

// Deterministic "busy" slots so the demo looks lived in
const busy = (key) => {
  let h = 0;
  for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h % 3 === 0;
};

export function initBooking() {
  const root = document.querySelector('#booking-app');
  if (!root) return;

  const state = { step: 0, cat: categories[0].id, service: null, master: null, date: null, time: null };
  const steps = [...root.querySelectorAll('[data-step]')];
  const bar = root.querySelector('[data-progress]');
  const counter = root.querySelector('[data-step-count]');
  const back = root.querySelector('[data-back]');
  const next = root.querySelector('[data-next]');
  const summaries = root.querySelectorAll('[data-summary]');

  // Preselect from the price page link (?service=...) or a team card
  const params = new URLSearchParams(location.search);
  const preset = services.find((s) => s.name.en === params.get('service'));
  if (preset) {
    state.service = preset;
    state.cat = preset.cat;
  }

  // Step 1: category chips and services
  const catList = root.querySelector('[data-cats]');
  const serviceList = root.querySelector('[data-services]');
  catList.innerHTML = categories
    .map((c) => `<button type="button" class="chip" data-cat="${c.id}">${t(c.short)}</button>`)
    .join('');
  const renderServices = () => {
    catList.querySelectorAll('[data-cat]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === state.cat)));
    serviceList.innerHTML = services
      .filter((s) => s.cat === state.cat)
      .map(
        (s, i) => `
        <label class="option">
          <input type="radio" name="service" value="${i}" class="peer sr-only" ${state.service === s ? 'checked' : ''} data-name="${s.name.en}" />
          <span class="option-box">
            <span class="grow"><span class="block font-semibold">${t(s.name)}</span><span class="block text-sm opacity-60">${duration(s.time)}</span></span>
            <span class="font-semibold">${L('from', 'від')} ${price(s.price)}</span>
          </span>
        </label>`,
      )
      .join('');
  };
  catList.addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    state.cat = b.dataset.cat;
    renderServices();
  });
  serviceList.addEventListener('change', (e) => {
    state.service = services.find((s) => s.name.en === e.target.dataset.name);
    state.master = null;
    update();
  });

  // Step 2: masters who do this category
  const masterList = root.querySelector('[data-masters]');
  const renderMasters = () => {
    const list = masters.filter((m) => !state.service || m.cats.includes(state.service.cat));
    masterList.innerHTML =
      `<label class="option">
        <input type="radio" name="master" value="any" class="peer sr-only" ${state.master === 'any' ? 'checked' : ''} />
        <span class="option-box"><span class="grid size-12 shrink-0 place-items-center rounded-full bg-rose/30 text-lg" aria-hidden="true">✦</span><span class="grow"><span class="block font-semibold">${L('Anyone available', 'Будь-хто вільний')}</span><span class="block text-sm opacity-60">${L('We will match a stylist to your time', 'Підберемо майстра під ваш час')}</span></span></span>
      </label>` +
      list
        .map(
          (m) => `
        <label class="option">
          <input type="radio" name="master" value="${m.id}" class="peer sr-only" ${state.master?.id === m.id ? 'checked' : ''} />
          <span class="option-box">
            <img src="${img(m.photo, 120, 120)}" alt="" class="size-12 shrink-0 rounded-full object-cover grayscale" loading="lazy" />
            <span class="grow"><span class="block font-semibold">${t(m.name)}</span><span class="block text-sm opacity-60">${t(m.role)}, ${m.years} ${L('years', 'років')}</span></span>
          </span>
        </label>`,
        )
        .join('');
  };
  masterList.addEventListener('change', (e) => {
    state.master = e.target.value === 'any' ? 'any' : masters.find((m) => m.id === e.target.value);
    state.time = null;
    update();
  });

  // Step 3: dates and slots
  const dateList = root.querySelector('[data-dates]');
  const slotList = root.querySelector('[data-slots]');
  const today = new Date();
  const dates = Array.from({ length: DAYS }, (_, i) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + i + 1));
  dateList.innerHTML = dates
    .map(
      (d, i) => `<button type="button" class="date-chip" data-date="${i}">
        <span class="block text-xs uppercase opacity-60">${weekday.format(d)}</span>
        <span class="block text-xl font-semibold">${d.getDate()}</span>
      </button>`,
    )
    .join('');
  const renderSlots = () => {
    dateList.querySelectorAll('[data-date]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.date) === state.date)));
    if (state.date === null) {
      slotList.innerHTML = `<p class="col-span-full text-sm opacity-60">${L('Pick a day first', 'Спершу оберіть день')}</p>`;
      return;
    }
    const masterKey = state.master === 'any' ? 'any' : state.master?.id || '';
    slotList.innerHTML = HOURS.map((h) => {
      const off = busy(`${state.date}${h}${masterKey}`);
      return `<button type="button" class="slot" data-time="${h}" ${off ? 'disabled aria-label="' + h + L(', taken', ', зайнято') + '"' : ''} aria-pressed="${state.time === h}">${h}</button>`;
    }).join('');
  };
  dateList.addEventListener('click', (e) => {
    const b = e.target.closest('[data-date]');
    if (!b) return;
    state.date = Number(b.dataset.date);
    state.time = null;
    update();
  });
  slotList.addEventListener('click', (e) => {
    const b = e.target.closest('[data-time]');
    if (!b || b.disabled) return;
    state.time = b.dataset.time;
    update();
  });

  // Summary shown on the last step and after sending
  const summaryHtml = () => {
    const d = state.date !== null ? dates[state.date] : null;
    const who = state.master === 'any' ? L('Anyone available', 'Будь-хто вільний') : t(state.master?.name) || '';
    return `
      <div class="flex justify-between gap-4"><dt class="opacity-60">${L('Service', 'Послуга')}</dt><dd class="text-right font-semibold">${state.service ? t(state.service.name) : ''}</dd></div>
      <div class="flex justify-between gap-4"><dt class="opacity-60">${L('Stylist', 'Майстер')}</dt><dd class="text-right font-semibold">${who}</dd></div>
      <div class="flex justify-between gap-4"><dt class="opacity-60">${L('When', 'Коли')}</dt><dd class="text-right font-semibold">${d ? `${dayMonth.format(d)}, ${state.time}` : ''}</dd></div>
      <div class="flex justify-between gap-4 border-t border-current/15 pt-3"><dt class="opacity-60">${L('Price', 'Вартість')}</dt><dd class="text-right font-semibold">${state.service ? L('from ', 'від ') + price(state.service.price) : ''}</dd></div>`;
  };

  const valid = () =>
    [Boolean(state.service), Boolean(state.master), state.date !== null && Boolean(state.time), true][state.step];

  function update(animate = false) {
    steps.forEach((s, i) => (s.hidden = i !== state.step));
    if (animate && !reduced) gsap.fromTo(steps[state.step], { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.6, ease: 'expo.out' });
    if (state.step === 1) renderMasters();
    if (state.step === 2) renderSlots();
    summaries.forEach((el) => (el.innerHTML = summaryHtml()));
    bar.style.transform = `scaleX(${(state.step + 1) / steps.length})`;
    counter.textContent = L(`Step ${state.step + 1} of ${steps.length}`, `Крок ${state.step + 1} з ${steps.length}`);
    back.hidden = state.step === 0;
    next.hidden = state.step === steps.length - 1;
    next.disabled = !valid();
  }

  const go = (dir) => {
    state.step = Math.min(steps.length - 1, Math.max(0, state.step + dir));
    update(true);
    if (window.innerWidth < 768) scrollToTarget('#book');
  };
  next.addEventListener('click', () => valid() && go(1));
  back.addEventListener('click', () => go(-1));

  // Team cards can jump straight to step 2 with the master picked
  document.querySelectorAll('[data-book-master]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const m = masters.find((x) => x.id === btn.dataset.bookMaster);
      state.cat = m.cats[0];
      if (!state.service || !m.cats.includes(state.service.cat)) state.service = services.find((s) => s.cat === m.cats[0]);
      state.master = m;
      state.step = 2;
      renderServices();
      update(true);
      scrollToTarget('#book');
    }),
  );

  // Final submit
  const form = root.querySelector('form');
  const done = root.querySelector('[data-done]');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    root.querySelector('[data-done-summary]').innerHTML = summaryHtml();
    root.querySelector('[data-flow]').hidden = true;
    done.hidden = false;
    done.focus();
    if (!reduced) gsap.from(done, { opacity: 0, y: 30, duration: 0.8, ease: 'expo.out' });
  });

  renderServices();
  update();
  if (preset) setTimeout(() => scrollToTarget('#book'), 600);
}
