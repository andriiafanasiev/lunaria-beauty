// Salon content used by both pages: services, prices and the team.
export const img = (id, w = 1200, h) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=80`;

export const categories = [
  { id: 'hair', name: 'Стрижки і укладки', short: 'Стрижка', photo: '1717160675643-53a7a2ebaa9f', from: 600 },
  { id: 'color', name: 'Фарбування', short: 'Фарбування', photo: '1779350676620-fde279b1d023', from: 1800 },
  { id: 'care', name: 'Догляд за обличчям', short: 'Догляд', photo: '1552693673-1bf958298935', from: 900 },
  { id: 'makeup', name: 'Макіяж і брови', short: 'Макіяж', photo: '1487412947147-5cebf100ffc2', from: 650 },
  { id: 'nails', name: 'Манікюр і педикюр', short: 'Нігті', photo: '1632345031435-8727f6897d53', from: 450 },
];

export const services = [
  { cat: 'hair', name: 'Жіноча стрижка', time: 60, price: 900, note: 'Миття і укладка включені' },
  { cat: 'hair', name: 'Стрижка кінчиків', time: 40, price: 600 },
  { cat: 'hair', name: 'Чоловіча стрижка', time: 45, price: 600 },
  { cat: 'hair', name: 'Укладка на вихід', time: 50, price: 800 },
  { cat: 'hair', name: 'Зачіска на подію', time: 90, price: 1600, note: 'Пробна зачіска окремо' },
  { cat: 'color', name: 'Фарбування коренів', time: 90, price: 1800 },
  { cat: 'color', name: 'Фарбування в один тон', time: 120, price: 2200, note: 'Ціна залежить від довжини' },
  { cat: 'color', name: 'Airtouch і балаяж', time: 270, price: 4200, note: 'Консультація перед процедурою безкоштовна' },
  { cat: 'color', name: 'Тонування', time: 60, price: 1400 },
  { cat: 'color', name: 'Відновлення після освітлення', time: 75, price: 1500 },
  { cat: 'care', name: 'Доглядова чистка', time: 75, price: 1400, note: 'Комбінована чистка і маска за типом шкіри' },
  { cat: 'care', name: 'Пілінг', time: 45, price: 1100, note: 'З жовтня по березень' },
  { cat: 'care', name: 'Масаж обличчя', time: 40, price: 900 },
  { cat: 'care', name: 'Ритуал зволоження', time: 60, price: 1300 },
  { cat: 'makeup', name: 'Денний макіяж', time: 50, price: 1100 },
  { cat: 'makeup', name: 'Вечірній макіяж', time: 70, price: 1500 },
  { cat: 'makeup', name: 'Корекція і фарбування брів', time: 40, price: 650 },
  { cat: 'makeup', name: 'Ламінування брів', time: 60, price: 950 },
  { cat: 'nails', name: 'Манікюр з покриттям', time: 90, price: 750, note: 'Зняття попереднього покриття включено' },
  { cat: 'nails', name: 'Манікюр без покриття', time: 45, price: 450 },
  { cat: 'nails', name: 'Педикюр з покриттям', time: 90, price: 950 },
  { cat: 'nails', name: 'Дизайн', time: 15, price: 50, note: 'За один ніготь' },
];

export const masters = [
  { id: 'alina', name: 'Аліна Кравчук', role: 'Колористка', years: 9, cats: ['color', 'hair'], photo: '1648157963892-fa90a04e278b' },
  { id: 'olia', name: 'Оля Мельник', role: 'Стилістка-перукарка', years: 7, cats: ['hair'], photo: '1506863530036-1efeddceb993' },
  { id: 'marko', name: 'Марко Бондар', role: 'Барбер і стиліст', years: 6, cats: ['hair'], photo: '1553521041-d168abd31de3' },
  { id: 'iia', name: 'Ія Савчук', role: 'Косметологиня і візажистка', years: 11, cats: ['care', 'makeup'], photo: '1768247695735-e10baa73e917' },
  { id: 'daryna', name: 'Дарина Ткач', role: 'Майстриня манікюру', years: 5, cats: ['nails'], photo: '1730573520149-7a5b97d35ccc' },
];

export const price = (n) => n.toLocaleString('uk-UA') + ' ₴';
export const duration = (m) => (m >= 60 ? `${Math.floor(m / 60)} год${m % 60 ? ` ${m % 60} хв` : ''}` : `${m} хв`);
