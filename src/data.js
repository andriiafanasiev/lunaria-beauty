// Salon content in both languages: services, prices and the team.
import { lang } from './lib/i18n.js';

export const img = (id, w = 1200, h) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=80`;

export const categories = [
  { id: 'hair', name: { en: 'Haircuts & styling', uk: 'Стрижки і укладки' }, short: { en: 'Hair', uk: 'Стрижки' }, photo: '1717160675643-53a7a2ebaa9f', from: 600,
    text: { en: 'Precision cuts, blow-dries and event styling. Wash and finish are always included.', uk: 'Точні стрижки, укладки і зачіски на подію. Миття і фініш завжди включені.' } },
  { id: 'color', name: { en: 'Colour', uk: 'Фарбування' }, short: { en: 'Colour', uk: 'Колір' }, photo: '1648157963892-fa90a04e278b', from: 1400,
    text: { en: 'Roots, single tone, airtouch and balayage, with a free consultation before any lightening.', uk: 'Корені, один тон, airtouch і балаяж. Перед освітленням консультація безкоштовна.' } },
  { id: 'care', name: { en: 'Skin care', uk: 'Догляд за обличчям' }, short: { en: 'Skin', uk: 'Догляд' }, photo: '1552693673-1bf958298935', from: 900,
    text: { en: 'Facials, peels and massage matched to your skin, with no products pushed at the desk.', uk: 'Чистки, пілінги і масаж під ваш тип шкіри, без продажу баночок на рецепції.' } },
  { id: 'makeup', name: { en: 'Make-up & brows', uk: 'Макіяж і брови' }, short: { en: 'Make-up', uk: 'Макіяж' }, photo: '1487412947147-5cebf100ffc2', from: 650,
    text: { en: 'Day and evening make-up, brow shaping, tint and lamination.', uk: 'Денний і вечірній макіяж, корекція, фарбування і ламінування брів.' } },
  { id: 'nails', name: { en: 'Nails', uk: 'Манікюр і педикюр' }, short: { en: 'Nails', uk: 'Нігті' }, photo: '1632345031435-8727f6897d53', from: 450,
    text: { en: 'Manicure and pedicure with long-wear gel. Removal of old coating included.', uk: 'Манікюр і педикюр зі стійким покриттям. Зняття старого покриття включено.' } },
];

export const services = [
  { cat: 'hair', name: { en: "Women's haircut", uk: 'Жіноча стрижка' }, time: 60, price: 900 },
  { cat: 'hair', name: { en: 'Trim', uk: 'Стрижка кінчиків' }, time: 40, price: 600 },
  { cat: 'hair', name: { en: "Men's haircut", uk: 'Чоловіча стрижка' }, time: 45, price: 600 },
  { cat: 'hair', name: { en: 'Blow-dry', uk: 'Укладка' }, time: 50, price: 800 },
  { cat: 'hair', name: { en: 'Event styling', uk: 'Зачіска на подію' }, time: 90, price: 1600 },
  { cat: 'color', name: { en: 'Root colour', uk: 'Фарбування коренів' }, time: 90, price: 1800 },
  { cat: 'color', name: { en: 'Single tone', uk: 'Фарбування в один тон' }, time: 120, price: 2200 },
  { cat: 'color', name: { en: 'Airtouch & balayage', uk: 'Airtouch і балаяж' }, time: 270, price: 4200 },
  { cat: 'color', name: { en: 'Toning', uk: 'Тонування' }, time: 60, price: 1400 },
  { cat: 'color', name: { en: 'Bond repair', uk: 'Відновлення після освітлення' }, time: 75, price: 1500 },
  { cat: 'care', name: { en: 'Deep-cleansing facial', uk: 'Доглядова чистка' }, time: 75, price: 1400 },
  { cat: 'care', name: { en: 'Chemical peel', uk: 'Пілінг' }, time: 45, price: 1100 },
  { cat: 'care', name: { en: 'Face massage', uk: 'Масаж обличчя' }, time: 40, price: 900 },
  { cat: 'care', name: { en: 'Hydration ritual', uk: 'Ритуал зволоження' }, time: 60, price: 1300 },
  { cat: 'makeup', name: { en: 'Day make-up', uk: 'Денний макіяж' }, time: 50, price: 1100 },
  { cat: 'makeup', name: { en: 'Evening make-up', uk: 'Вечірній макіяж' }, time: 70, price: 1500 },
  { cat: 'makeup', name: { en: 'Brow shape & tint', uk: 'Корекція і фарбування брів' }, time: 40, price: 650 },
  { cat: 'makeup', name: { en: 'Brow lamination', uk: 'Ламінування брів' }, time: 60, price: 950 },
  { cat: 'nails', name: { en: 'Gel manicure', uk: 'Манікюр з покриттям' }, time: 90, price: 750 },
  { cat: 'nails', name: { en: 'Classic manicure', uk: 'Манікюр без покриття' }, time: 45, price: 450 },
  { cat: 'nails', name: { en: 'Gel pedicure', uk: 'Педикюр з покриттям' }, time: 90, price: 950 },
  { cat: 'nails', name: { en: 'Nail art, per nail', uk: 'Дизайн, за ніготь' }, time: 15, price: 50 },
];

export const masters = [
  { id: 'alina', name: { en: 'Alina Kravchuk', uk: 'Аліна Кравчук' }, role: { en: 'Colourist', uk: 'Колористка' }, years: 9, cats: ['color', 'hair'], photo: '1648157963892-fa90a04e278b' },
  { id: 'olia', name: { en: 'Olia Melnyk', uk: 'Оля Мельник' }, role: { en: 'Hair stylist', uk: 'Стилістка-перукарка' }, years: 7, cats: ['hair'], photo: '1506863530036-1efeddceb993' },
  { id: 'marko', name: { en: 'Marko Bondar', uk: 'Марко Бондар' }, role: { en: 'Barber & stylist', uk: 'Барбер і стиліст' }, years: 6, cats: ['hair'], photo: '1553521041-d168abd31de3' },
  { id: 'iia', name: { en: 'Iia Savchuk', uk: 'Ія Савчук' }, role: { en: 'Skin & make-up', uk: 'Косметологиня і візажистка' }, years: 11, cats: ['care', 'makeup'], photo: '1768247695735-e10baa73e917' },
  { id: 'daryna', name: { en: 'Daryna Tkach', uk: 'Дарина Ткач' }, role: { en: 'Nail artist', uk: 'Майстриня манікюру' }, years: 5, cats: ['nails'], photo: '1730573520149-7a5b97d35ccc' },
];

const loc = lang === 'uk' ? 'uk-UA' : 'en-GB';
export const price = (n) => n.toLocaleString(loc).replace(/,/g, ' ') + ' ₴';
export const duration = (m) =>
  lang === 'uk'
    ? m >= 60 ? `${Math.floor(m / 60)} год${m % 60 ? ` ${m % 60} хв` : ''}` : `${m} хв`
    : m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}` : `${m} min`;
export const locale = loc;
