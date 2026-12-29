/**
 * Centralized asset + brand configuration for the GUESS landing page.
 *
 * Swap any image path here to use updated product photography.
 * Add new cards to GAME_CARDS to extend the showcase / gallery.
 */
export const HERO_BG = '/images/hero-bg.jpeg';

export const GAME_CARDS = [
  {
    id: 'bounou',
    nameAr: 'ياسين بونو',
    nameEn: 'Yassine Bounou',
    category: 'players',
    categoryLabel: 'لاعب',
    image: '/images/card-bounou.jpeg',
  },
  {
    id: 'bayern',
    nameAr: 'بايرن ميونيخ',
    nameEn: 'Bayern Munich',
    category: 'clubs',
    categoryLabel: 'نادي',
    image: '/images/card-bayern.jpeg',
  },
  {
    id: 'kane',
    nameAr: 'هاري كين',
    nameEn: 'Harry Kane',
    category: 'players',
    categoryLabel: 'لاعب',
    image: '/images/card-harry-kane.jpeg',
  },
  {
    id: 'enrique',
    nameAr: 'لويس إنريكي',
    nameEn: 'Luis Enrique',
    category: 'coaches',
    categoryLabel: 'مدرب',
    image: '/images/card-luis-enrique.jpeg',
  },
];

export const ORDER_CONFIG = {
  // Official GUESS WhatsApp business number (country code + number, digits only).
  whatsappNumber: '212629505311',
  // Optional backend endpoint for future order API integration.
  apiEndpoint: '',
};

export const NAV_LINKS = [
  { href: '#top', label: 'الرئيسية' },
  { href: '#about', label: 'اكتشف اللعبة' },
  { href: '#showcase', label: 'البطاقات' },
  { href: '#how-it-works', label: 'طريقة اللعب' },
  { href: '#order', label: 'اطلب الآن' },
];
