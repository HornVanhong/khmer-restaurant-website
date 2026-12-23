export const dishes = [
  {
    slug: 'fish-amok',
    name: 'Fish Amok',
    km: 'អាម៉ុកត្រី',
    category: 'Signature Mains',
    description:
      'Silky coconut curry, fresh kroeung and tender river fish, gently steamed in banana leaf.',
    kmDescription: 'ត្រីស្រស់ចំហុយជាមួយគ្រឿងការីដូងខ្ចីក្នុងស្លឹកចេក។',
    price: 850,
    image: '/images/dish-fish-amok.jpg',
    tag: 'Recommended',
    available: true,
  },
  {
    slug: 'beef-lok-lak',
    name: 'Beef Lok Lak',
    km: 'ឡុកឡាក់សាច់គោ',
    category: 'Signature Mains',
    description:
      'Wok-seared beef, Kampot pepper lime and a soft farm egg.',
    kmDescription: 'សាច់គោឆាភ្លើងខ្លាំង ជាមួយម្រេចកំពត និងក្រូចឆ្មារ។',
    price: 900,
    image: '/images/dish-beef-lok-lak.jpg',
    tag: 'Popular',
    available: true,
  },
  {
    slug: 'kuy-teav',
    name: 'Khmer Kuy Teav',
    km: 'គុយទាវខ្មែរ',
    category: 'Noodles',
    description:
      'A slow-simmered clear broth with rice noodles and garden herbs.',
    kmDescription: 'ស៊ុបគុយទាវស្ងោរយូរ ជាមួយសាច់ និងបន្លែស្រស់។',
    price: 500,
    image: '/images/dish-kuy-teav.jpg',
    tag: '',
    available: true,
  },
  {
    slug: 'khmer-red-curry',
    name: 'Chicken Curry',
    km: 'ការីសាច់មាន់',
    category: 'Curries & Soups',
    description:
      'Tender chicken simmered in gentle coconut curry with seasonal vegetables and toasted spices.',
    kmDescription: 'ការីដូងខ្ចីជាមួយសាច់មាន់ បន្លែតាមរដូវ និងគ្រឿងទេសក្រអូប។',
    price: 800,
    image: '/images/dish-khmer-red-curry.jpg',
    tag: 'Recommended',
    available: true,
  },
  {
    slug: 'fresh-spring-rolls',
    name: 'Fresh Spring Rolls',
    km: 'គួងស្រស់ខ្មែរ',
    category: 'Starters',
    description:
      'Delicate rice paper rolls filled with market herbs, crisp vegetables and savory dipping sauce.',
    kmDescription: 'គួងរុំបន្លែស្រស់ និងឱសថខ្មែរ ជាមួយទឹកជ្រលក់ពិសេស។',
    price: 450,
    image: '/images/ingredients-kroeung.jpg',
    tag: 'Popular',
    available: true,
  },
  {
    slug: 'mango-sticky-rice',
    name: 'Mango Sticky Rice',
    km: 'បាយដំណើបស្វាយ',
    category: 'Desserts & Drinks',
    description:
      'Warm coconut-infused sticky rice paired with sweet ripe mango and toasted sesame.',
    kmDescription: 'បាយដំណើបដូងក្រអូប ជាមួយស្វាយទុំផ្អែម និងល្ងលីង។',
    price: 400,
    image: '/images/dish-sankhya-lapov.jpg',
    tag: '',
    available: true,
  },
];

export const categories = [
  'All',
  'Signature Mains',
  'Curries & Soups',
  'Noodles',
  'Starters',
  'Desserts & Drinks',
];
export const photo = (path: string) => path;
export const nav = [
  ['Home', '/'],
  ['Menu', '/menu'],
  ['About', '/about'],
  ['Gallery', '/gallery'],
  ['Contact', '/contact'],
];

export const DEMO_KHR_PER_USD = 4100;
export const DELIVERY_FEE_CENTS = 150;
export const FREE_DELIVERY_THRESHOLD_CENTS = 3000;
