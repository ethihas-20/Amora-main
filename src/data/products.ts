import type { PrintingFinish, Product, ProductCategory } from '../types';
import rawProducts from '../../content/products.json';

export const BRAND_LOGO_URL = '/assets/amora-emblem-clean.png';
export const INSTAGRAM_URL = 'https://www.instagram.com/amora.co._?dmpr=eDcycW4yZm1qNzM%3D';
export const INSTAGRAM_HANDLE = '@amora.co._';
export const STUDIO_EMAIL = 'amora.copap@gmail.com';
export const WHATSAPP_NUMBER = '919819442335';
export const WHATSAPP_CATALOG_URL = 'https://wa.me/c/919819442335';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildProductEnquiryWhatsAppUrl(productName: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Amora.co, I would like to enquire about ${productName}.`
  )}`;
}

export const CATEGORY_TABS: ProductCategory[] = [
  'All',
  'Corporate Merchandise',
  'Polaroids & Photo Products',
  'Personalised Gifts',
  'Stickers',
  'Bookmarks & Stationery',
  'Posters & Prints',
];

export const ACCENT_SWATCHES = [
  { name: 'Amora Plum', hex: '#6D2E58' },
  { name: 'Dusty Rose', hex: '#C88DA0' },
  { name: 'Blush', hex: '#EBC6CF' },
  { name: 'Ivory', hex: '#F8F4EA' },
  { name: 'Lilac', hex: '#D8C6E6' },
  { name: 'Charcoal', hex: '#2E2A32' },
];

// Dedicated High-Resolution Genuine Product Images
export const PRODUCT_IMAGES: Record<string, string> = {
  // Client Confirmed Highlight & Corporate Products
  'executive-onboarding-kit': '/assets/catalog/corporate-merchandise/executive-onboarding-kit.jpg',
  'basic-white-mug': '/assets/catalog/corporate-merchandise/white-ceramic-mug.jpg',
  'black-patch-mug': '/assets/catalog/corporate-merchandise/black-patch-mug.jpg',
  'notebook-pen-gift-set': '/assets/catalog/corporate-merchandise/notebook-pen-gift-set.jpg',
  'premium-lock-diary': '/assets/catalog/corporate-merchandise/premium-lock-diary.jpg',
  'premium-laptop-sleeve': '/assets/catalog/corporate-merchandise/premium-laptop-sleeve.jpg',
  'corporate-backpack': '/assets/catalog/corporate-merchandise/corporate-backpack.jpg',
  'fridge-magnets': '/assets/catalog/corporate-merchandise/fridge-magnets.jpg',
  'hook-leather-keychain': '/assets/catalog/corporate-merchandise/hook-leather-keychain.jpg',
  'steel-shape-keychain': '/assets/catalog/corporate-merchandise/steel-shape-keychain.jpg',
  'acrylic-keychain': '/assets/catalog/corporate-merchandise/acrylic-keychain.jpg',
  'mobile-touch-pen': '/assets/catalog/corporate-merchandise/mobile-touch-pen.jpg',
  'executive-metal-pen': '/assets/catalog/corporate-merchandise/executive-metal-pen.jpg',

  // Corporate Merchandise (Confirmed Studio Photos from WhatsApp)
  'custom-printed-mousepad': '/assets/catalog/WhatsApp Image 2026-11-25 at 10.30.33 AM.jpeg',
  'custom-printed-round-mousepad': '/assets/catalog/WhatsApp Image 2026-11-25 at 10.30.35 AM.jpeg',
  'custom-printed-keyboard-mat': '/assets/catalog/WhatsApp Image 2026-11-25 at 10.30.34 AM (3).jpeg',
  'custom-printed-coffee-mug': '/assets/catalog/WhatsApp Image 2026-11-25 at 10.30.34 AM (2).jpeg',
  'custom-printed-sipper-bottle': '/assets/catalog/WhatsApp Image 2026-11-25 at 10.30.34 AM.jpeg',
  'custom-printed-sports-bottle': '/assets/catalog/WhatsApp Image 2026-11-25 at 10.30.34 AM (1).jpeg',

  // Polaroid packs use their matching local product photography where available.
  'matte-polaroids-5': '/assets/catalog/photo-products/pack of 5 Matte Polaroids.jpeg',
  'matte-polaroids-8': '/assets/catalog/photo-products/Pack of 8 Matte Polaroids.jpeg',
  'matte-polaroids-16': '/assets/catalog/photo-products/Pack of 16 Matte Polaroids.jpeg',
  'glossy-polaroids-16': '/assets/catalog/photo-products/Pack of 16 Glossy Polaroids.jpeg',

  // Special Photo Products & Keepsakes
  'spotify-couple-photo-frame': '/assets/catalog/b2c/spotify-frame.jpg',
  'personalised-photo-cushion': '/assets/catalog/b2c/personalised-gifts.jpg',
  'kpop-group-pack': '/assets/catalog/photo-products/K-Pop Group Pack.jpeg',
  'film-strips-3': '/assets/catalog/photo-products/Film Strips (Set of 3).jpeg',
  'spotify-polaroids-3': '/assets/catalog/photo-products/Spotify polaroids set of 3.jpeg',

  // Stickers & Decals
  'goofy-cat-stickers': '/assets/catalog/photo-products/Goofy cat stickers.jpeg',
  'demon-slayer-stickers': '/assets/catalog/photo-products/Demon slayer stickers.jpeg',
  'cool-laptop-stickers': '/assets/catalog/photo-products/Cool laptop stickers.jpeg',
  'bts-stickers': '/assets/catalog/photo-products/BTS stickers.jpeg',
  'aesthetic-stickers-transparent': '/assets/catalog/photo-products/Aesthetic stickers transparent.jpeg',
  'one-piece-stickers-transparent': '/assets/catalog/photo-products/One piece sticker anime.jpeg',
  'custom-stickers-transparent': '/assets/catalog/photo-products/Custom stickers transparent.jpeg',

  // Bookmarks & Reading Accessories
  'page-whisper': '/assets/catalog/b2c/bookmarks.jpg',
  'velour-mark': '/assets/catalog/b2c/bookmarks.jpg',
  'whispered-duo': '/assets/catalog/photo-products/Whispered duo bookmarks.jpeg',
  'classic-matte-duo': '/assets/catalog/photo-products/Classic Matte Duo Bookmarks.jpeg',

  // Posters & Wall Art
  'a3-matte-grande': '/assets/catalog/b2c/posters.jpg',
  'a4-glossy-vivid': '/assets/catalog/b2c/posters.jpg',
  'a3-glossy-grande': '/assets/catalog/b2c/posters.jpg',
};

export function getProductImage(productId: string): string {
  return PRODUCT_IMAGES[productId] || '';
}

export const PRODUCTS: Product[] = (rawProducts as Product[]).map((p) => ({
  ...p,
  imageUrl: PRODUCT_IMAGES[p.id] || p.imageUrl || undefined,
}));

export const PRINTING_FINISHES: PrintingFinish[] = [
  {
    id: 'uv',
    name: 'UV Print',
    bestFor: 'Full-colour logos & tactile pop on bottles and mugs',
    note: 'Crisp multi-colour reproduction with raised tactile ink feel.',
    perUnitAdder: 25,
  },
  {
    id: 'screen',
    name: 'Screen Print',
    bestFor: 'Crisp 1–2 colour bold corporate logos at scale',
    note: 'Cost-efficient solid Pantone-matched ink coverage.',
    perUnitAdder: 0,
  },
  {
    id: 'sublimation',
    name: 'Sublimation',
    bestFor: 'Edge-to-edge full artwork on mugs, mousepads & mats',
    note: 'Permanent heat-infused colour that never peels or cracks.',
    perUnitAdder: 15,
  },
  {
    id: 'laser',
    name: 'Laser Engraving',
    bestFor: 'Understated executive finish on metal drinkware',
    note: 'Permanent metallic mark ideal for leadership & client gifting.',
    perUnitAdder: 35,
  },
];

export const CORPORATE_PILLARS = [
  {
    number: '01',
    title: 'Customised Employee Welcome Kits',
    description:
      'Cohesive Day-1 onboarding boxes pairing sipper bottles, ceramic mugs, desk mats, and a personalised welcome note card.',
  },
  {
    number: '02',
    title: 'Company-Branded Merchandise',
    description:
      'Colour-accurate utility essentials built for tech teams, agencies, conferences, and studio offsites — strictly from 36+ pieces.',
  },
  {
    number: '03',
    title: 'Employee Appreciation Gifts',
    description:
      'Work anniversaries, milestone recognitions, and festive hampers finished with thoughtful editorial packaging.',
  },
  {
    number: '04',
    title: 'Custom Printing Solutions',
    description:
      'In-house proofing across UV, screen, sublimation, and laser engraving so every shade matches your brand identity.',
  },
];

export const INSTAGRAM_LOOKBOOK = [
  {
    id: 'ig-1',
    title: 'Monsoon Polaroid Keepsake Set',
    caption: 'Warm matte borders & custom date notes — ordered as a single gift.',
    category: 'No MOQ',
    visualType: 'polaroids' as const,
    accent: '#6D2E58',
    sampleText: 'Rainy evenings · Kalyan',
    imageUrl: '/assets/catalog/photo-products/Pack of 8 Matte Polaroids.jpeg',
  },
  {
    id: 'ig-2',
    title: 'Q3 Onboarding Welcome Box',
    caption: '75 matte sipper bottles & stitched keyboard mats dispatched to Mumbai.',
    category: 'Corporate 75 pcs',
    visualType: 'sports-bottle' as const,
    accent: '#2E2A32',
    sampleText: 'NORTHSTAR LABS',
    imageUrl: '/assets/catalog/corporate-merchandise/sipper-bottle-600ml.jpg',
  },
  {
    id: 'ig-3',
    title: 'Pressed Petal Silk Bookmarks',
    caption: '300 GSM cotton stock with hand-knotted plum satin tassels.',
    category: 'Personal Gift',
    visualType: 'bookmark' as const,
    accent: '#6D2E58',
    sampleText: 'Read slowly, keep well',
    imageUrl: '/assets/catalog/photo-products/Whispered duo bookmarks.jpeg',
  },
  {
    id: 'ig-4',
    title: 'Booth Strips & Wax-Sealed Notes',
    caption: 'Anniversary memory strips paired with textured letter envelopes.',
    category: 'Keepsake Suite',
    visualType: 'photostrips-letters' as const,
    accent: '#6D2E58',
    sampleText: 'Three years & counting',
    imageUrl: '/assets/catalog/photo-products/Film Strips (Set of 3).jpeg',
  },
  {
    id: 'ig-5',
    title: 'Studio Ceramic Mug Run',
    caption: '120 minimalist cream & plum desk mugs for an architecture firm.',
    category: 'Corporate 120 pcs',
    visualType: 'mug' as const,
    accent: '#2E2A32',
    sampleText: 'ATELIER K',
    imageUrl: '/assets/catalog/corporate-merchandise/coffee-mug.jpg',
  },
  {
    id: 'ig-6',
    title: 'Botanical Vinyl Sticker Sheets',
    caption: 'Kiss-cut matte laptop & journal stickers from our Kalyan desk.',
    category: 'Stickers',
    visualType: 'sticker-sheet' as const,
    accent: '#C88DA0',
    sampleText: 'pretty things',
    imageUrl: '/assets/catalog/photo-products/Aesthetic stickers transparent.jpeg',
  },
];
