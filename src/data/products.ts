import type { FilmReference } from '@/components/video/FilmModal';

export interface ChapterMeta {
  id: string;
  number: string;
  label: string;
  subtitle: string;
  theme: 'light' | 'dark';
}

export const CHAPTERS: ChapterMeta[] = [
  { id: 'prelude', number: '00', label: 'Prelude', subtitle: 'The world of Apple', theme: 'light' },
  { id: 'iphone', number: '01', label: 'iPhone', subtitle: 'A new perspective', theme: 'light' },
  { id: 'mac', number: '02', label: 'Mac', subtitle: 'Power, refined', theme: 'light' },
  { id: 'ipad', number: '03', label: 'iPad', subtitle: 'Creativity without limits', theme: 'dark' },
  { id: 'watch', number: '04', label: 'Apple Watch', subtitle: 'Every moment matters', theme: 'light' },
  { id: 'airpods', number: '05', label: 'AirPods', subtitle: 'Sound, reimagined', theme: 'light' },
  { id: 'vision', number: '06', label: 'Vision Pro', subtitle: 'Beyond the screen', theme: 'light' },
  { id: 'ecosystem', number: '07', label: 'Ecosystem', subtitle: 'Everything, together', theme: 'light' },
  { id: 'archive', number: '08', label: 'The Archive', subtitle: 'A collection of ideas', theme: 'light' },
  { id: 'epilogue', number: '09', label: 'Epilogue', subtitle: 'The experience continues', theme: 'dark' },
];

export const HLS_STREAMS = {
  iphoneDuo:
    'https://www.apple.com/105/media/in/iphone-duo/2026/9305e4b9-72d9-4c05-9381-b572adadd5e5/films/product/iphone-duo-product-tpl-in-2026_16x9.m3u8',
  iphone18Pro:
    'https://www.apple.com/105/media/in/iphone-18-pro/2026/591df885-5ee2-4173-86e6-401021249f7c/films/product/iphone-18-pro-product-tpl-in-2026_16x9.m3u8',
  macbookNeo:
    'https://www.apple.com/105/media/in/macbook-neo/2026/eee281c9-06d4-45d9-9a37-ef16ad413279/films/product/macbook-neo-product-tpl-in-2026_16x9.m3u8',
  macbookAir:
    'https://www.apple.com/105/media/in/macbook-air/2026/ff11cb38-708e-4c28-9653-1b01a2f8fd2b/films/product/macbook-air-product-tpl-in-2026_16x9.m3u8',
  macbookPro:
    'https://www.apple.com/105/media/in/macbook-pro/proled-xdr-display/2026/6d28dc1b-b32e-419e-8706-47639678b6da/films/product/macbook-pro-product-tpl-in-2026_16x9.m3u8',
  airpodsPro3:
    'https://www.apple.com/105/media/us/airpods-pro/2025/7acffb13-4adb-40b1-9393-8f1c99bc6c90/films/product/airpods-pro-product-tpl-us-2025_16x9.m3u8',
} as const;

export const OFFICIAL_FILMS: FilmReference[] = [
  {
    id: 'film-iphone-18-pro',
    title: 'Introducing iPhone 18 Pro',
    subtitle: '48MP Main camera with variable aperture, A20 Pro, and next-generation vapour chamber.',
    youtubeId: 'Q3zwkxqh1t0',
    youtubeUrl: 'https://www.youtube.com/watch?v=Q3zwkxqh1t0',
    posterSrc: '/assets/images/iphone/18pro-hero-end.webp',
    durationNote: 'VIDEO A · OFFICIAL PRODUCT FILM',
  },
  {
    id: 'film-iphone-duo',
    title: 'Introducing iPhone Duo',
    subtitle: 'The largest iPhone display ever, in a thin foldable design powered by A20 Pro.',
    youtubeId: 'FUfGcZ092b0',
    youtubeUrl: 'https://www.youtube.com/watch?v=FUfGcZ092b0',
    posterSrc: '/assets/images/iphone/duo-open.webp',
    durationNote: 'VIDEO B · OFFICIAL PRODUCT FILM',
  },
  {
    id: 'film-macbook-pro-m6',
    title: 'Introducing the new MacBook Pro with M6',
    subtitle: 'PROLED XDR Display and next-generation Apple silicon craftsmanship.',
    youtubeId: 'vT-o5hh1cVc',
    youtubeUrl: 'https://www.youtube.com/watch?v=vT-o5hh1cVc',
    hlsUrl: HLS_STREAMS.macbookPro,
    posterSrc: '/assets/images/mac/pro-hero.webp',
    durationNote: 'VIDEO C / D · HLS & YOUTUBE',
  },
  {
    id: 'film-macbook-neo',
    title: 'Introducing MacBook Neo',
    subtitle: 'Durable aluminium design in Silver, Blush, Citrus, and Indigo with Liquid Retina.',
    hlsUrl: HLS_STREAMS.macbookNeo,
    posterSrc: '/assets/images/mac/neo-hero.webp',
    durationNote: 'VIDEO E · OFFICIAL APPLE HLS',
  },
  {
    id: 'film-macbook-air',
    title: 'MacBook Air with M5',
    subtitle: 'Thin. Light. Built for AI and Apple Intelligence in an ultra-portable enclosure.',
    hlsUrl: HLS_STREAMS.macbookAir,
    posterSrc: '/assets/images/mac/air-top.webp',
    durationNote: 'VIDEO F · OFFICIAL APPLE HLS',
  },
  {
    id: 'film-airpods-pro-3',
    title: 'Introducing AirPods Pro 3',
    subtitle: 'Acoustic architecture, Active Noise Cancellation, and spatial sound.',
    youtubeId: 'EMmKs8vMKhU',
    youtubeUrl: 'https://www.youtube.com/watch?v=EMmKs8vMKhU',
    hlsUrl: HLS_STREAMS.airpodsPro3,
    posterSrc: '/assets/images/airpods/pro3-hero.webp',
    durationNote: 'VIDEO G · HLS & YOUTUBE',
  },
  {
    id: 'film-watch-s12',
    title: 'Introducing Apple Watch Series 12',
    subtitle: 'Advanced health and fitness sensing paired with a refined case silhouette.',
    youtubeId: 'MO9HJsUxEEk',
    youtubeUrl: 'https://www.youtube.com/watch?v=MO9HJsUxEEk',
    posterSrc: '/assets/images/watch/s12-end.webp',
    durationNote: 'VIDEO H · OFFICIAL PRODUCT FILM',
  },
  {
    id: 'film-sept-2026-event',
    title: 'September 2026 Apple Event',
    subtitle: 'Keynote chapters: 06:36 iPhone 18 Pro · 30:14 AirPods 5 · 35:45 Apple Watch · 52:39 iPhone Duo.',
    youtubeId: '39BalPDuTo0',
    youtubeUrl: 'https://www.youtube.com/watch?v=39BalPDuTo0',
    startSeconds: 396,
    posterSrc: '/assets/images/hero/iphone-family.webp',
    durationNote: 'VIDEO I · KEYNOTE TIMELINE',
  },
];

export type ArchiveCategory =
  | 'All'
  | 'iPhone'
  | 'Mac'
  | 'iPad'
  | 'Apple Watch'
  | 'AirPods'
  | 'Vision Pro'
  | 'Home & Accessories';

export const ARCHIVE_CATEGORIES: ArchiveCategory[] = [
  'All',
  'iPhone',
  'Mac',
  'iPad',
  'Apple Watch',
  'AirPods',
  'Vision Pro',
  'Home & Accessories',
];

export interface ArchiveItem {
  id: string;
  name: string;
  generation: string;
  category: Exclude<ArchiveCategory, 'All'>;
  summary: string;
  highlights: string[];
  image: string;
  transparent?: boolean;
  featured?: boolean;
  officialUrl: string;
}

export const ARCHIVE_PRODUCTS: ArchiveItem[] = [
  // iPhone
  {
    id: 'arch-iphone-duo',
    name: 'iPhone Duo',
    generation: '2026 · Foldable Architecture',
    category: 'iPhone',
    summary:
      'The largest iPhone display ever, engineered into a thin foldable silhouette with A20 Pro and a 48MP Dual Fusion camera system.',
    highlights: ['Foldable Display', 'A20 Pro', '48MP Dual Fusion'],
    image: '/assets/images/iphone/duo-open.webp',
    featured: true,
    officialUrl: 'https://www.apple.com/in/iphone-duo/',
  },
  {
    id: 'arch-iphone-18-pro',
    name: 'iPhone 18 Pro & Pro Max',
    generation: '2026 · Pro Line',
    category: 'iPhone',
    summary:
      'Sculpted around a next-generation vapour chamber, A20 Pro chip, and a 48MP Main camera featuring variable aperture.',
    highlights: ['Variable Aperture', 'A20 Pro', 'Burgundy · Glacier · Silver · Black'],
    image: '/assets/images/iphone/18pro-hero-end.webp',
    officialUrl: 'https://www.apple.com/in/iphone-18-pro/',
  },
  {
    id: 'arch-iphone-air',
    name: 'iPhone Air',
    generation: 'Current Lineup · Ultra-Thin',
    category: 'iPhone',
    summary:
      'Remarkably thin titanium profile engineered for effortless portability and Apple Intelligence.',
    highlights: ['Ultra-Thin Profile', 'Apple Intelligence'],
    image: '/assets/images/archive/iphone-air.webp',
    officialUrl: 'https://www.apple.com/in/iphone-air/',
  },
  {
    id: 'arch-iphone-17',
    name: 'iPhone 17',
    generation: 'Current Lineup',
    category: 'iPhone',
    summary:
      'Refined everyday flagship balancing vibrant colour finishes, elevated camera optics, and lasting endurance.',
    highlights: ['Dual Camera System', 'Apple Intelligence'],
    image: '/assets/images/archive/iphone-17.webp',
    officialUrl: 'https://www.apple.com/in/iphone-17/',
  },
  {
    id: 'arch-iphone-17e',
    name: 'iPhone 17e',
    generation: 'Current Lineup',
    category: 'iPhone',
    summary:
      'Essential iPhone craftsmanship built around durable glass, responsive silicon, and all-day battery life.',
    highlights: ['Durable Enclosure', 'All-Day Battery'],
    image: '/assets/images/archive/iphone-17e.webp',
    officialUrl: 'https://www.apple.com/in/iphone-17e/',
  },
  {
    id: 'arch-iphone-16',
    name: 'iPhone 16',
    generation: 'Continuing Model',
    category: 'iPhone',
    summary:
      'Precision aerospace-grade aluminium form factor continuing in the official India lineup.',
    highlights: ['Camera Control', 'Apple Intelligence'],
    image: '/assets/images/hero/iphone-family.webp',
    officialUrl: 'https://www.apple.com/in/shop/buy-iphone/iphone-16',
  },

  // Mac
  {
    id: 'arch-macbook-pro',
    name: 'MacBook Pro',
    generation: 'M6 & PROLED XDR Display',
    category: 'Mac',
    summary:
      'Precision-milled enclosure available with the landmark PROLED XDR Display and next-generation M6 silicon.',
    highlights: ['PROLED XDR', 'M6 Silicon'],
    image: '/assets/images/mac/pro-tile.webp',
    transparent: true,
    featured: true,
    officialUrl: 'https://www.apple.com/in/macbook-pro/',
  },
  {
    id: 'arch-macbook-air',
    name: 'MacBook Air 13″ & 15″',
    generation: 'M5 Generation',
    category: 'Mac',
    summary:
      'Fanless aluminium silence powered by the M5 chip in Sky Blue and signature finishes for effortless all-day mobility.',
    highlights: ['M5 Chip', '13″ & 15″', 'Silent Design'],
    image: '/assets/images/mac/air-hero.webp',
    transparent: true,
    officialUrl: 'https://www.apple.com/in/macbook-air/',
  },
  {
    id: 'arch-macbook-neo',
    name: 'MacBook Neo',
    generation: '2026 · New Form',
    category: 'Mac',
    summary:
      'Expressive portable Mac crafted in Silver, Blush, Citrus, and Indigo durable aluminium with a Liquid Retina display.',
    highlights: ['4 Finishes', 'Liquid Retina', 'Apple Intelligence'],
    image: '/assets/images/mac/neo-hero.webp',
    officialUrl: 'https://www.apple.com/in/macbook-neo/',
  },
  {
    id: 'arch-imac',
    name: 'iMac',
    generation: 'All-in-One Desktop',
    category: 'Mac',
    summary:
      'An impossibly thin desktop canvas framed in vivid architectural colour and crisp 4.5K Retina clarity.',
    highlights: ['All-in-One', 'Studio Colour Spectrum'],
    image: '/assets/images/mac/imac-end.webp',
    officialUrl: 'https://www.apple.com/in/imac/',
  },
  {
    id: 'arch-mac-mini',
    name: 'Mac mini',
    generation: 'Compact Desktop',
    category: 'Mac',
    summary:
      'Concentrated desktop performance sculpted into an ultra-compact footprint of recycled aluminium.',
    highlights: ['Compact Architecture', 'Front & Rear I/O'],
    image: '/assets/images/archive/mac-mini.webp',
    officialUrl: 'https://www.apple.com/in/mac-mini/',
  },
  {
    id: 'arch-mac-studio',
    name: 'Mac Studio',
    generation: 'Workstation Class',
    category: 'Mac',
    summary:
      'Thermal and computational architecture built for intensive studio pipelines, paired cleanly with external XDR displays.',
    highlights: ['Studio Thermal Design', 'Workstation Performance'],
    image: '/assets/images/archive/mac-studio.webp',
    officialUrl: 'https://www.apple.com/in/mac-studio/',
  },
  {
    id: 'arch-studio-display-xdr',
    name: 'Studio Display & Studio Display XDR',
    generation: '5K Retina & Mini-LED XDR',
    category: 'Mac',
    summary:
      'Reference-grade 27-inch desktop displays spanning standard 5K clarity up to 120Hz Mini-LED HDR with Thunderbolt 5.',
    highlights: ['5K Retina XDR', '120Hz Adaptive Sync', 'Thunderbolt 5'],
    image: '/assets/images/archive/studio-display-xdr.webp',
    officialUrl: 'https://www.apple.com/in/studio-display-xdr/',
  },

  // iPad
  {
    id: 'arch-ipad-pro',
    name: 'iPad Pro',
    generation: 'M5 · Ultra Retina XDR',
    category: 'iPad',
    summary:
      'Apple’s thinnest slate paired with Ultra Retina XDR optics, M5 speed, and responsive Apple Pencil Pro precision.',
    highlights: ['M5 Chip', 'Ultra Retina XDR', 'Space Black & Silver'],
    image: '/assets/images/ipad/pro-hero.webp',
    featured: true,
    officialUrl: 'https://www.apple.com/in/ipad-pro/',
  },
  {
    id: 'arch-ipad-air',
    name: 'iPad Air',
    generation: '11″ & 13″',
    category: 'iPad',
    summary:
      'Balanced creative canvas combining lightweight aluminium construction with high-bandwidth Apple silicon.',
    highlights: ['11″ & 13″', 'Magic Keyboard Support'],
    image: '/assets/images/archive/ipad-air.webp',
    transparent: true,
    officialUrl: 'https://www.apple.com/in/ipad-air/',
  },
  {
    id: 'arch-ipad-11',
    name: 'iPad',
    generation: '11″ · A16',
    category: 'iPad',
    summary:
      'All-screen Liquid Retina versatility in four playful finishes for everyday sketching, reading, and learning.',
    highlights: ['Liquid Retina', 'A16 Chip', 'Four Colours'],
    image: '/assets/images/archive/ipad-11.webp',
    officialUrl: 'https://www.apple.com/in/ipad-11/',
  },
  {
    id: 'arch-ipad-mini',
    name: 'iPad mini',
    generation: 'Compact Canvas',
    category: 'iPad',
    summary:
      'Pocketable precision canvas built for field notes, handheld illustration, and one-handed mobility.',
    highlights: ['Ultra-Compact', 'Apple Pencil Pro Ready'],
    image: '/assets/images/archive/ipad-mini.webp',
    transparent: true,
    officialUrl: 'https://www.apple.com/in/ipad-mini/',
  },

  // Apple Watch
  {
    id: 'arch-watch-s12',
    name: 'Apple Watch Series 12',
    generation: '2026 · Series 12',
    category: 'Apple Watch',
    summary:
      'Sculpted edge-to-edge display integrated with advanced health sensing, readiness insights, and wearable intelligence.',
    highlights: ['Advanced Health Sensing', 'Wearable AI Assistant'],
    image: '/assets/images/watch/s12-hero.webp',
    featured: true,
    officialUrl: 'https://www.apple.com/in/apple-watch-series-12/',
  },
  {
    id: 'arch-watch-ultra4',
    name: 'Apple Watch Ultra 4',
    generation: '2026 · Endurance Titanium',
    category: 'Apple Watch',
    summary:
      'Aerospace-grade Natural and Black titanium cases crafted for extreme endurance, satellite readiness, and alpine precision.',
    highlights: ['Natural & Black Titanium', 'Extended Endurance'],
    image: '/assets/images/watch/ultra4-hero.webp',
    officialUrl: 'https://www.apple.com/in/apple-watch-ultra-4/',
  },
  {
    id: 'arch-watch-se3',
    name: 'Apple Watch SE 3',
    generation: 'Essential Line',
    category: 'Apple Watch',
    summary:
      'Core fitness, heart, and sleep awareness distilled into an approachable aluminium watch case.',
    highlights: ['Fitness & Sleep', 'Essential Design'],
    image: '/assets/images/archive/watch-se3.webp',
    officialUrl: 'https://www.apple.com/in/apple-watch-se-3/',
  },

  // AirPods
  {
    id: 'arch-airpods-pro3',
    name: 'AirPods Pro 3',
    generation: 'Pro In-Ear Architecture',
    category: 'AirPods',
    summary:
      'Custom acoustic geometry, Active Noise Cancellation, heart-rate sensing, and effortless spatial transparency.',
    highlights: ['Active Noise Cancellation', 'Acoustic Seal'],
    image: '/assets/images/airpods/pro3-hero.webp',
    featured: true,
    officialUrl: 'https://www.apple.com/in/airpods-pro/',
  },
  {
    id: 'arch-airpods-5',
    name: 'AirPods 5',
    generation: 'Open & ANC Architecture',
    category: 'AirPods',
    summary:
      'Redesigned acoustic architecture bringing immersive Active Noise Cancellation and hands-free Siri AI to AirPods 5.',
    highlights: ['Active Noise Cancellation', 'Redesigned Acoustics'],
    image: '/assets/images/airpods/airpods5-hero.webp',
    officialUrl: 'https://www.apple.com/in/airpods-5/',
  },
  {
    id: 'arch-airpods-max2',
    name: 'AirPods Max 2',
    generation: 'Over-Ear Reference',
    category: 'AirPods',
    summary:
      'Breathable knit mesh canopy, machined aluminium earcups, and acoustic cushions in five saturated finishes.',
    highlights: ['Machined Aluminium', 'Five Finishes'],
    image: '/assets/images/airpods/max2-design.webp',
    officialUrl: 'https://www.apple.com/in/airpods-max/',
  },

  // Vision Pro
  {
    id: 'arch-vision-pro',
    name: 'Apple Vision Pro',
    generation: 'M5 · Dual Knit Band · visionOS',
    category: 'Vision Pro',
    summary:
      'Laminated three-dimensional glass, M5 spatial silicon, and the balanced Dual Knit Band blending digital apps into your room.',
    highlights: ['M5 Chip', 'Dual Knit Band', 'Mac Virtual Display'],
    image: '/assets/images/vision/vision-hero.webp',
    featured: true,
    officialUrl: 'https://www.apple.com/apple-vision-pro/',
  },

  // Home & Accessories
  {
    id: 'arch-apple-tv-4k',
    name: 'Apple TV 4K',
    generation: 'Living Room Hub',
    category: 'Home & Accessories',
    summary:
      'Cinema-grade 4K HDR playback, Dolby Atmos spatial audio integration, and hands-free Siri AI intelligence.',
    highlights: ['4K HDR', 'Spatial Audio Hub'],
    image: '/assets/images/archive/apple-tv-4k.webp',
    officialUrl: 'https://www.apple.com/in/apple-tv-4k/',
  },
  {
    id: 'arch-homepod-2',
    name: 'HomePod (2nd generation)',
    generation: 'Room-Sensing Acoustics',
    category: 'Home & Accessories',
    summary:
      'Seamless acoustic mesh concealing computational room-sensing audio and private smart home control.',
    highlights: ['Spatial Audio', 'Home Hub'],
    image: '/assets/images/archive/homepod-2.webp',
    officialUrl: 'https://www.apple.com/in/homepod-2nd-generation/',
  },
  {
    id: 'arch-homepod-mini-2',
    name: 'HomePod mini 2',
    generation: 'Compact Acoustic Sphere',
    category: 'Home & Accessories',
    summary:
      '360-degree room-filling sound, multi-room pairing, and Siri AI engineered into a woven acoustic sphere.',
    highlights: ['360° Sound', 'Multi-Room Audio'],
    image: '/assets/images/archive/homepod-mini-2.webp',
    officialUrl: 'https://www.apple.com/in/homepod-mini/',
  },
  {
    id: 'arch-apple-pencil-pro',
    name: 'Apple Pencil Pro & Magic Accessories',
    generation: 'Precision Input',
    category: 'Home & Accessories',
    summary:
      'Squeeze, barrel roll, and haptic feedback tools alongside Magic Keyboard and MagSafe ecosystems.',
    highlights: ['Haptic Feedback', 'Barrel Roll', 'MagSafe'],
    image: '/assets/images/archive/apple-pencil-pro.webp',
    transparent: true,
    officialUrl: 'https://www.apple.com/in/apple-pencil/',
  },
];
