import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const SOURCE_DIR = path.join(ROOT, 'source-assets');
const PUBLIC_IMG_DIR = path.join(ROOT, 'public', 'assets', 'images');
const MANIFEST_PATH = path.join(ROOT, 'src', 'data', 'asset-manifest.json');

const QUALITY_MAP = {
  hero: 90,
  product: 92,
  editorial: 90,
  macro: 92,
  transparent: 94,
};

const ASSETS = [
  // hero/
  {
    id: 'hero-iphone-family',
    category: 'hero',
    slug: 'iphone-family',
    kind: 'hero',
    url: 'https://www.apple.com/v/homepage/images/iphone-family/a/hero_iphone_family__be5jkzxszb1e_large_2x.jpg',
    fallbackUrl: 'https://www.apple.com/v/homepage/images/iphone-family/a/hero_iphone_family__be5jkzxszb1e_large.jpg',
  },

  // iphone/
  {
    id: 'iphone-duo-closed',
    category: 'iphone',
    slug: 'duo-closed',
    kind: 'product',
    url: 'https://www.apple.com/in/iphone-duo/images/overview/media-hero/hero_startframe__fcol1x2us8i2_large_2x.jpg',
  },
  {
    id: 'iphone-duo-open',
    category: 'iphone',
    slug: 'duo-open',
    kind: 'hero',
    url: 'https://www.apple.com/in/iphone-duo/images/overview/media-hero/hero_endframe__gdt3l3spaqie_large_2x.jpg',
  },
  {
    id: 'iphone-duo-colors',
    category: 'iphone',
    slug: 'duo-colors',
    kind: 'product',
    url: 'https://www.apple.com/newsroom/images/2026/09/apple-unveils-iphone-duo/article/Apple-iPhone-Duo-colors-260909_big.jpg.large_2x.jpg',
    fallbackUrl: 'https://www.apple.com/newsroom/images/2026/09/apple-unveils-iphone-duo/article/Apple-iPhone-Duo-colors-260909_big.jpg.large.jpg',
  },
  {
    id: 'iphone-duo-display',
    category: 'iphone',
    slug: 'duo-display',
    kind: 'editorial',
    url: 'https://www.apple.com/v/iphone-duo/e/images/overview/highlights/highlights_display_endframe__e0hi6rmf3hg2_large_2x.jpg',
  },
  {
    id: 'iphone-duo-ios',
    category: 'iphone',
    slug: 'duo-ios',
    kind: 'editorial',
    url: 'https://www.apple.com/in/iphone-duo/images/overview/highlights/ios__dt9ns9weq4gi_large_2x.jpg',
  },
  {
    id: 'iphone-duo-camera',
    category: 'iphone',
    slug: 'duo-camera',
    kind: 'macro',
    url: 'https://www.apple.com/v/iphone-duo/e/images/overview/highlights/highlights_camera_endframe__eggbiv0kjg2u_large_2x.jpg',
  },
  {
    id: 'iphone-18pro-hero-start',
    category: 'iphone',
    slug: '18pro-hero-start',
    kind: 'hero',
    url: 'https://www.apple.com/v/iphone-18-pro/e/images/overview/media-hero/hero_startframe__ck15fj8f67hy_large_2x.jpg',
    fallbackUrl: 'https://www.apple.com/v/iphone-18-pro/e/images/overview/media-hero/hero_startframe__ck15fj8f67hy_large.jpg',
  },
  {
    id: 'iphone-18pro-hero-end',
    category: 'iphone',
    slug: '18pro-hero-end',
    kind: 'hero',
    url: 'https://www.apple.com/v/iphone-18-pro/e/images/overview/media-hero/hero_endframe__fbxsnz8txcia_large_2x.jpg',
  },
  {
    id: 'iphone-18pro-camera-macro',
    category: 'iphone',
    slug: '18pro-camera-macro',
    kind: 'macro',
    url: 'https://www.apple.com/v/iphone-18-pro/e/images/overview/highlights/main_camera_endframe__fcjfhs06rdme_large_2x.jpg',
    fallbackUrl: 'https://www.apple.com/v/iphone-18-pro/e/images/overview/highlights/main_camera_endframe__fcjfhs06rdme_large.jpg',
  },
  {
    id: 'iphone-18pro-finish-burgundy',
    category: 'iphone',
    slug: '18pro-finish-burgundy',
    kind: 'product',
    url: 'https://www.apple.com/v/iphone-18-pro/e/images/overview/product-viewer/color_burgundy__f95it7a6dnyq_large_2x.jpg',
  },
  {
    id: 'iphone-18pro-finish-glacier',
    category: 'iphone',
    slug: '18pro-finish-glacier',
    kind: 'product',
    url: 'https://www.apple.com/v/iphone-18-pro/e/images/overview/product-viewer/color_glacier__fkxlpbz0ruy6_large_2x.jpg',
  },
  {
    id: 'iphone-18pro-finish-silver',
    category: 'iphone',
    slug: '18pro-finish-silver',
    kind: 'product',
    url: 'https://www.apple.com/v/iphone-18-pro/e/images/overview/product-viewer/color_silver__c0oudn0fzw4m_large_2x.jpg',
  },
  {
    id: 'iphone-18pro-finish-black',
    category: 'iphone',
    slug: '18pro-finish-black',
    kind: 'product',
    url: 'https://www.apple.com/v/iphone-18-pro/e/images/overview/product-viewer/color_black__dseo2tvypuc2_large_2x.jpg',
  },

  // mac/
  {
    id: 'mac-neo-hero',
    category: 'mac',
    slug: 'neo-hero',
    kind: 'hero',
    url: 'https://www.apple.com/v/macbook-neo/c/images/overview/welcome/hero_endframe__c62q483im5si_xlarge_2x.jpg',
    fallbackUrl: 'https://www.apple.com/v/macbook-neo/c/images/overview/welcome/hero_endframe__c62q483im5si_xlarge.jpg',
  },
  {
    id: 'mac-neo-static',
    category: 'mac',
    slug: 'neo-static',
    kind: 'hero',
    url: 'https://www.apple.com/v/macbook-neo/c/images/overview/welcome/hero_static__c07b68h6ap2e_xlarge_2x.jpg',
    fallbackUrl: 'https://www.apple.com/v/macbook-neo/c/images/overview/welcome/hero_static__c07b68h6ap2e_xlarge.jpg',
  },
  {
    id: 'mac-neo-colors',
    category: 'mac',
    slug: 'neo-colors',
    kind: 'product',
    url: 'https://www.apple.com/v/macbook-neo/c/images/overview/highlights/highlights_colors_endframe__c5rr2wp9mp0m_large_2x.jpg',
    fallbackUrl: 'https://www.apple.com/v/macbook-neo/c/images/overview/highlights/highlights_colors_endframe__c5rr2wp9mp0m_large.jpg',
  },
  {
    id: 'mac-neo-display',
    category: 'mac',
    slug: 'neo-display',
    kind: 'editorial',
    url: 'https://www.apple.com/v/macbook-neo/c/images/overview/highlights/highlights_display_endframe__c0qk6ggqxdw2_large_2x.jpg',
  },
  {
    id: 'mac-air-hero',
    category: 'mac',
    slug: 'air-hero',
    kind: 'transparent',
    url: 'https://www.apple.com/v/macbook-air/z/images/overview/hero/hero_static__c9sislzzicq6_large_2x.png',
  },
  {
    id: 'mac-air-side',
    category: 'mac',
    slug: 'air-side',
    kind: 'macro',
    url: 'https://www.apple.com/v/macbook-air/z/images/overview/design/color/design_side_skyblue__dtyt9gw4nfiq_large_2x.jpg',
  },
  {
    id: 'mac-air-top',
    category: 'mac',
    slug: 'air-top',
    kind: 'product',
    url: 'https://www.apple.com/v/macbook-air/z/images/overview/design/color/design_top_skyblue__eepkvlvjzcia_large_2x.jpg',
  },
  {
    id: 'mac-air-magsafe',
    category: 'mac',
    slug: 'air-magsafe',
    kind: 'macro',
    url: 'https://www.apple.com/v/macbook-air/z/images/overview/design/color/design_magsafe_skyblue__gii6y9jn1yai_large_2x.jpg',
  },
  {
    id: 'mac-air-chip',
    category: 'mac',
    slug: 'air-chip',
    kind: 'editorial',
    url: 'https://www.apple.com/v/macbook-air/z/images/overview/highlights/mx_chip_endframe__bjtjjh2urgoi_large_2x.jpg',
  },
  {
    id: 'mac-air-design-profile',
    category: 'mac',
    slug: 'air-design-profile',
    kind: 'transparent',
    url: 'https://www.apple.com/v/macbook-air/z/images/overview/design/design_hero_static__e56c1v71mr6u_large_2x.png',
  },
  {
    id: 'mac-air-sizes',
    category: 'mac',
    slug: 'air-sizes',
    kind: 'product',
    url: 'https://www.apple.com/v/macbook-air/z/images/overview/design/sizes/design_sizes_endframe__ckfqlo8f44eq_large_2x.jpg',
  },
  {
    id: 'mac-air-portable',
    category: 'mac',
    slug: 'air-portable',
    kind: 'editorial',
    url: 'https://www.apple.com/v/macbook-air/z/images/overview/design/gallery/design_portable__fclorhedjziq_large_2x.jpg',
  },
  {
    id: 'mac-air-display',
    category: 'mac',
    slug: 'air-display',
    kind: 'editorial',
    url: 'https://www.apple.com/v/macbook-air/z/images/overview/design/gallery/design_display__6gsewglvvtee_large_2x.jpg',
  },
  {
    id: 'mac-pro-hero',
    category: 'mac',
    slug: 'pro-hero',
    kind: 'hero',
    url: 'https://www.apple.com/v/macbook-pro/proled-xdr-display/b/images/overview/media-hero/hero_endframe__cbmuy7bc28r6_large_2x.avif',
    fallbackUrl: 'https://www.apple.com/v/macbook-pro/proled-xdr-display/b/images/overview/media-hero/hero_endframe__cbmuy7bc28r6_large_2x.jpg',
  },
  {
    id: 'mac-pro-hero-start',
    category: 'mac',
    slug: 'pro-hero-start',
    kind: 'hero',
    url: 'https://www.apple.com/v/macbook-pro/proled-xdr-display/b/images/overview/media-hero/hero_startframe__d1c2zgie9w6e_large_2x.avif',
    fallbackUrl: 'https://www.apple.com/v/macbook-pro/proled-xdr-display/b/images/overview/media-hero/hero_startframe__d1c2zgie9w6e_large_2x.jpg',
  },
  {
    id: 'mac-pro-proled',
    category: 'mac',
    slug: 'pro-proled',
    kind: 'editorial',
    url: 'https://www.apple.com/v/macbook-pro/proled-xdr-display/b/images/overview/highlights/highlights_proled_endframe__cg0n8lwqorau_large_2x.avif',
    fallbackUrl: 'https://www.apple.com/v/macbook-pro/proled-xdr-display/b/images/overview/highlights/highlights_proled_endframe__cg0n8lwqorau_large_2x.jpg',
  },
  {
    id: 'mac-pro-chip',
    category: 'mac',
    slug: 'pro-chip',
    kind: 'macro',
    url: 'https://www.apple.com/v/macbook-pro/proled-xdr-display/b/images/overview/highlights/highlights_chip_endframe__ekeapu5ki4q6_large_2x.avif',
    fallbackUrl: 'https://www.apple.com/v/macbook-pro/proled-xdr-display/b/images/overview/highlights/highlights_chip_endframe__ekeapu5ki4q6_large_2x.jpg',
  },
  {
    id: 'mac-pro-tile',
    category: 'mac',
    slug: 'pro-tile',
    kind: 'transparent',
    url: 'https://www.apple.com/v/macbook-pro/proled-xdr-display/b/images/overview/product-viewer/modal/product-tile_macbook_proled_xdr__d81stf7ksgwi_large_2x.png',
    fallbackUrl: 'https://www.apple.com/v/macbook-pro/proled-xdr-display/b/images/overview/product-viewer/modal/product-tile_macbook_proled_xdr__d81stf7ksgwi_large.png',
  },
  {
    id: 'mac-imac-hero',
    category: 'mac',
    slug: 'imac-hero',
    kind: 'hero',
    url: 'https://www.apple.com/v/imac/y/images/overview/welcome/welcome_hero_startframe__chij3faz783m_large_2x.jpg',
    fallbackUrl: 'https://www.apple.com/v/imac/y/images/overview/welcome/welcome_hero_startframe__chij3faz783m_large.jpg',
  },
  {
    id: 'mac-imac-end',
    category: 'mac',
    slug: 'imac-end',
    kind: 'hero',
    url: 'https://www.apple.com/v/imac/y/images/overview/welcome/welcome_hero_endframe__d52o4xucwrki_large_2x.jpg',
  },
  {
    id: 'mac-imac-blue',
    category: 'mac',
    slug: 'imac-blue',
    kind: 'product',
    url: 'https://www.apple.com/v/imac/y/images/overview/closer-look/colors_pf_blue__dcjh5k0mdhea_large_2x.jpg',
  },
  {
    id: 'mac-imac-pink',
    category: 'mac',
    slug: 'imac-pink',
    kind: 'product',
    url: 'https://www.apple.com/v/imac/y/images/overview/closer-look/colors_pf_pink__elalcwr6swa6_large_2x.jpg',
  },
  {
    id: 'mac-imac-orange',
    category: 'mac',
    slug: 'imac-orange',
    kind: 'product',
    url: 'https://www.apple.com/v/imac/y/images/overview/closer-look/colors_pf_orange__dz3ilgdf6wcy_large_2x.jpg',
  },
  {
    id: 'mac-imac-green',
    category: 'mac',
    slug: 'imac-green',
    kind: 'product',
    url: 'https://www.apple.com/v/imac/y/images/overview/closer-look/colors_pf_green__f36bruwc7emy_large_2x.jpg',
  },

  // ipad/
  {
    id: 'ipad-pro-hero',
    category: 'ipad',
    slug: 'pro-hero',
    kind: 'hero',
    url: 'https://www.apple.com/v/ipad-pro/aw/images/overview/hero/hero_endframe__du5kcy4qnxkm_large_2x.jpg',
    fallbackUrl: 'https://www.apple.com/v/ipad-pro/aw/images/overview/hero/hero_endframe__du5kcy4qnxkm_large.jpg',
  },
  {
    id: 'ipad-pro-design',
    category: 'ipad',
    slug: 'pro-design',
    kind: 'macro',
    url: 'https://www.apple.com/v/ipad-pro/aw/images/overview/highlights/design__fz9jny9rl722_large_2x.jpg',
    fallbackUrl: 'https://www.apple.com/v/ipad-pro/aw/images/overview/highlights/design__fz9jny9rl722_large.jpg',
  },
  {
    id: 'ipad-pro-display',
    category: 'ipad',
    slug: 'pro-display',
    kind: 'editorial',
    url: 'https://www.apple.com/v/ipad-pro/aw/images/overview/highlights/display__cssypjgif58i_large_2x.jpg',
  },
  {
    id: 'ipad-pro-pencil-slide',
    category: 'ipad',
    slug: 'pro-pencil-slide',
    kind: 'product',
    url: 'https://www.apple.com/v/ipad-pro/aw/images/overview/closer-look/space-black/slide_1A__gnqepv0kr3ee_large_2x.jpg',
    fallbackUrl: 'https://www.apple.com/v/ipad-pro/aw/images/overview/closer-look/space-black/slide_1A__gnqepv0kr3ee_large.jpg',
  },
  {
    id: 'ipad-pro-pencil-highlight',
    category: 'ipad',
    slug: 'pro-pencil-highlight',
    kind: 'macro',
    url: 'https://www.apple.com/in/ipad-pro/images/overview/highlights/pencil__f9cvagwl616y_large_2x.jpg',
  },
  {
    id: 'ipad-pro-ipados',
    category: 'ipad',
    slug: 'pro-ipados',
    kind: 'editorial',
    url: 'https://www.apple.com/in/ipad-pro/images/overview/highlights/anim/ipados_endframe__du34nxba25w2_large_2x.jpg',
  },

  // watch/
  {
    id: 'watch-s12-hero',
    category: 'watch',
    slug: 's12-hero',
    kind: 'hero',
    url: 'https://www.apple.com/in/apple-watch-series-12/images/overview/media-hero/hero_static__ez4ez8lfb9oy_xlarge_2x.avif',
    fallbackUrl: 'https://www.apple.com/in/apple-watch-series-12/images/overview/media-hero/hero_static__ez4ez8lfb9oy_xlarge_2x.jpg',
  },
  {
    id: 'watch-s12-end',
    category: 'watch',
    slug: 's12-end',
    kind: 'hero',
    url: 'https://www.apple.com/v/apple-watch-series-12/b/images/overview/media-hero/hero_endframe__e3wgo83nx5ci_xlarge_2x.avif',
    fallbackUrl: 'https://www.apple.com/v/apple-watch-series-12/b/images/overview/media-hero/hero_endframe__e3wgo83nx5ci_xlarge_2x.jpg',
  },
  {
    id: 'watch-s12-sensing',
    category: 'watch',
    slug: 's12-sensing',
    kind: 'macro',
    url: 'https://www.apple.com/in/apple-watch-series-12/images/overview/highlights/highlights_sensing__b8jsk0rhldrm_large_2x.jpg',
  },
  {
    id: 'watch-s12-readiness',
    category: 'watch',
    slug: 's12-readiness',
    kind: 'editorial',
    url: 'https://www.apple.com/v/apple-watch-series-12/b/images/overview/highlights/highlights_readiness__f4up9oul6jmi_large_2x.jpg',
  },
  {
    id: 'watch-ultra4-hero',
    category: 'watch',
    slug: 'ultra4-hero',
    kind: 'hero',
    url: 'https://www.apple.com/in/apple-watch-ultra-4/images/overview/media-hero/hero_endframe__bhft73uaplpu_xlarge_2x.jpg',
  },
  {
    id: 'watch-ultra4-natural',
    category: 'watch',
    slug: 'ultra4-natural',
    kind: 'product',
    url: 'https://www.apple.com/in/apple-watch-ultra-4/images/overview/product-viewer/product_finishes_natural__fcf2wz3wghea_large_2x.jpg',
  },
  {
    id: 'watch-ultra4-black',
    category: 'watch',
    slug: 'ultra4-black',
    kind: 'product',
    url: 'https://www.apple.com/in/apple-watch-ultra-4/images/overview/product-viewer/product_finishes_black__d8fehns3thg2_large_2x.jpg',
  },
  {
    id: 'watch-ultra4-resistance',
    category: 'watch',
    slug: 'ultra4-resistance',
    kind: 'macro',
    url: 'https://www.apple.com/in/apple-watch-ultra-4/images/overview/product-viewer/product_resistance__dksc1rbsv9si_large_2x.jpg',
  },
  {
    id: 'watch-ultra4-running',
    category: 'watch',
    slug: 'ultra4-running',
    kind: 'editorial',
    url: 'https://www.apple.com/in/apple-watch-ultra-4/images/overview/running/running_hero__9uoyqxtm536a_xlarge_2x.jpg',
  },

  // airpods/
  {
    id: 'airpods-pro3-hero',
    category: 'airpods',
    slug: 'pro3-hero',
    kind: 'hero',
    url: 'https://www.apple.com/v/airpods-pro/t/images/overview/welcome/hero__b0eal3mn03ua_large_2x.jpg',
    fallbackUrl: 'https://www.apple.com/v/airpods-pro/t/images/overview/welcome/hero__b0eal3mn03ua_large.jpg',
  },
  {
    id: 'airpods-pro3-anc',
    category: 'airpods',
    slug: 'pro3-anc',
    kind: 'editorial',
    url: 'https://www.apple.com/v/airpods-pro/t/images/overview/highlights/highlights_noise_cancellation__cxd50c0etw4m_large_2x.jpg',
    fallbackUrl: 'https://www.apple.com/v/airpods-pro/t/images/overview/highlights/highlights_noise_cancellation__cxd50c0etw4m_large.jpg',
  },
  {
    id: 'airpods-pro3-case',
    category: 'airpods',
    slug: 'pro3-case',
    kind: 'product',
    url: 'https://www.apple.com/v/airpods-pro/t/images/overview/product-viewer/case_endframe__ca40ub2l8sgi_large_2x.jpg',
  },
  {
    id: 'airpods-pro3-acoustic',
    category: 'airpods',
    slug: 'pro3-acoustic',
    kind: 'macro',
    url: 'https://www.apple.com/v/airpods-pro/t/images/overview/product-viewer/closer_look_acoustic_a__dz4nc2yr9aqa_large_2x.jpg',
  },
  {
    id: 'airpods-5-hero',
    category: 'airpods',
    slug: 'airpods5-hero',
    kind: 'hero',
    url: 'https://www.apple.com/v/airpods-5/b/images/overview/welcome/hero__b73eeaa6ps9y_xlarge_2x.jpg',
  },
  {
    id: 'airpods-max2-design',
    category: 'airpods',
    slug: 'max2-design',
    kind: 'product',
    url: 'https://www.apple.com/v/airpods-max/l/images/overview/media-card/design_static__dph7m26odtg2_xlarge_2x.jpg',
  },
  {
    id: 'airpods-max2-colors',
    category: 'airpods',
    slug: 'max2-colors',
    kind: 'product',
    url: 'https://www.apple.com/v/airpods-max/l/images/overview/media-card/colors_static__vc9xxywyt4ya_xlarge_2x.jpg',
  },
  {
    id: 'airpods-max2-blue',
    category: 'airpods',
    slug: 'max2-blue',
    kind: 'editorial',
    url: 'https://www.apple.com/v/airpods-max/l/images/overview/bento/blue/bento_1_airpod_max_blue__blqgkfdancya_xlarge_2x.jpg',
  },

  // vision/
  {
    id: 'vision-hero',
    category: 'vision',
    slug: 'vision-hero',
    kind: 'hero',
    url: 'https://www.apple.com/v/apple-vision-pro/l/images/overview/hero/hero__cvgr5aj1ttsi_large_2x.jpg',
    fallbackUrl: 'https://www.apple.com/v/apple-vision-pro/l/images/overview/hero/hero__cvgr5aj1ttsi_large.jpg',
  },
  {
    id: 'vision-dual-knit',
    category: 'vision',
    slug: 'vision-dual-knit',
    kind: 'macro',
    url: 'https://www.apple.com/v/apple-vision-pro/l/images/overview/design/drawer/dual_knit_band__cuhpalc1t9ea_large_2x.jpg',
  },
  {
    id: 'vision-crown',
    category: 'vision',
    slug: 'vision-crown',
    kind: 'macro',
    url: 'https://www.apple.com/v/apple-vision-pro/l/images/overview/design/drawer/digital_crown__glqazz7c6qeu_large_2x.jpg',
  },
  {
    id: 'vision-displays',
    category: 'vision',
    slug: 'vision-displays',
    kind: 'macro',
    url: 'https://www.apple.com/v/apple-vision-pro/l/images/overview/technology/displays/hero_base__bpxhq09r962u_large_2x.jpg',
  },
  {
    id: 'vision-environments',
    category: 'vision',
    slug: 'vision-environments',
    kind: 'editorial',
    url: 'https://www.apple.com/v/apple-vision-pro/l/images/overview/visionos/drawer/environments__dr1soqwwcgq6_large_2x.jpg',
  },
  {
    id: 'vision-spatial-video',
    category: 'vision',
    slug: 'vision-spatial-video',
    kind: 'editorial',
    url: 'https://www.apple.com/v/apple-vision-pro/l/images/overview/experiences/photos-videos/drawer/spatial_videos__zzd227ws8lu6_large_2x.jpg',
  },
  {
    id: 'vision-mac-display',
    category: 'vision',
    slug: 'vision-mac-display',
    kind: 'editorial',
    url: 'https://www.apple.com/v/apple-vision-pro/l/images/overview/experiences/productivity/drawer/magic_keyboard__kes6sc8k5puq_large_2x.jpg',
  },

  // ecosystem/
  {
    id: 'ecosystem-continuity',
    category: 'ecosystem',
    slug: 'continuity',
    kind: 'editorial',
    url: 'https://www.apple.com/v/macbook-air/z/images/overview/highlights/continuity__12mxpklct2qy_large_2x.jpg',
  },

  // archive/
  {
    id: 'archive-iphone-air',
    category: 'archive',
    slug: 'iphone-air',
    kind: 'product',
    url: 'https://www.apple.com/v/iphone-air/i/images/overview/welcome/hero__c8vidxwr9imq_large_2x.jpg',
  },
  {
    id: 'archive-iphone-17',
    category: 'archive',
    slug: 'iphone-17',
    kind: 'product',
    url: 'https://www.apple.com/in/iphone-17/images/overview/welcome/hero_startframe__fslo8k8lane6_large_2x.jpg',
  },
  {
    id: 'archive-iphone-17e',
    category: 'archive',
    slug: 'iphone-17e',
    kind: 'product',
    url: 'https://www.apple.com/in/iphone-17e/images/overview/welcome/hero_endframe__eafizd06t6qa_large_2x.jpg',
  },
  {
    id: 'archive-mac-studio',
    category: 'archive',
    slug: 'mac-studio',
    kind: 'product',
    url: 'https://www.apple.com/v/mac-studio/o/images/overview/hero/static_front__fmvxob6uyxiu_large_2x.jpg',
  },
  {
    id: 'archive-mac-mini',
    category: 'archive',
    slug: 'mac-mini',
    kind: 'product',
    url: 'https://www.apple.com/v/mac-mini/ab/images/overview/welcome/welcome_hero__ckmy0qsqi8ia_large_2x.jpg',
  },
  {
    id: 'archive-studio-display-xdr',
    category: 'archive',
    slug: 'studio-display-xdr',
    kind: 'product',
    url: 'https://www.apple.com/v/studio-display-xdr/b/images/overview/welcome/hero_endframe__e9f8zohdmimy_large_2x.jpg',
  },
  {
    id: 'archive-ipad-air',
    category: 'archive',
    slug: 'ipad-air',
    kind: 'transparent',
    url: 'https://www.apple.com/v/ipad-air/ah/images/overview/hero/hero_endframe__6gl84bccyaqi_large_2x.png',
  },
  {
    id: 'archive-ipad-mini',
    category: 'archive',
    slug: 'ipad-mini',
    kind: 'transparent',
    url: 'https://www.apple.com/v/ipad-mini/a/images/overview/media-hero/hero_endframe__fa28q2pr6ree_large_2x.png',
  },
  {
    id: 'archive-ipad-11',
    category: 'archive',
    slug: 'ipad-11',
    kind: 'product',
    url: 'https://www.apple.com/in/ipad-11/images/overview/hero/hero__ecv967jz1y82_large_2x.jpg',
  },
  {
    id: 'archive-watch-se3',
    category: 'archive',
    slug: 'watch-se3',
    kind: 'product',
    url: 'https://www.apple.com/in/apple-watch-se-3/images/overview/welcome/hero__fnvi3x49ydei_large_2x.jpg',
  },
  {
    id: 'archive-apple-tv-4k',
    category: 'archive',
    slug: 'apple-tv-4k',
    kind: 'product',
    url: 'https://www.apple.com/in/apple-tv-4k/images/overview/welcome/hero__fwxqo8gh62ye_large_2x.jpg',
  },
  {
    id: 'archive-homepod-mini-2',
    category: 'archive',
    slug: 'homepod-mini-2',
    kind: 'product',
    url: 'https://www.apple.com/v/homepod-mini/n/images/overview/media-hero/hero_endframe__duismdpxrcq6_large_2x.jpg',
  },
  {
    id: 'archive-homepod-2',
    category: 'archive',
    slug: 'homepod-2',
    kind: 'product',
    url: 'https://www.apple.com/v/homepod-2nd-generation/e/images/overview/hero_homepod__f002zouobzyy_large_2x.jpg',
  },
  {
    id: 'archive-apple-pencil-pro',
    category: 'archive',
    slug: 'apple-pencil-pro',
    kind: 'transparent',
    url: 'https://www.apple.com/v/apple-pencil/ah/images/overview/hero/ipad_pro_pencil_pro__fijygeywjhqq_large_2x.png',
  },
];

const FETCH_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
  Accept: 'image/avif,image/webp,image/png,image/jpeg,*/*;q=0.8',
};

async function fetchBufferWithFallback(item) {
  const candidates = [item.url, item.fallbackUrl].filter(Boolean);
  let lastError = null;
  for (const candidateUrl of candidates) {
    try {
      const res = await fetch(candidateUrl, { headers: FETCH_HEADERS, redirect: 'follow' });
      if (!res.ok) {
        lastError = new Error(`HTTP ${res.status} for ${candidateUrl}`);
        continue;
      }
      const ab = await res.arrayBuffer();
      const buf = Buffer.from(ab);
      if (buf.length < 1024) {
        lastError = new Error(`Suspiciously small buffer (${buf.length} bytes) for ${candidateUrl}`);
        continue;
      }
      return { buf, usedUrl: candidateUrl };
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError || new Error(`Failed to fetch ${item.id}`);
}

async function processAsset(item) {
  const { buf, usedUrl } = await fetchBufferWithFallback(item);
  let workingBuf = buf;
  let workingUrl = usedUrl;
  let meta;

  try {
    meta = await sharp(workingBuf).metadata();
    // Test decode into raw to catch unsupported AVIF codecs early
    await sharp(workingBuf).webp({ quality: 80 }).toBuffer();
  } catch (err) {
    if (item.fallbackUrl && item.fallbackUrl !== workingUrl) {
      const res = await fetch(item.fallbackUrl, { headers: FETCH_HEADERS, redirect: 'follow' });
      if (!res.ok) throw err;
      workingBuf = Buffer.from(await res.arrayBuffer());
      workingUrl = item.fallbackUrl;
      meta = await sharp(workingBuf).metadata();
    } else {
      throw err;
    }
  }

  const ext = path.extname(new URL(workingUrl).pathname) || `.${meta.format || 'bin'}`;
  const rawCategoryDir = path.join(SOURCE_DIR, item.category);
  const outCategoryDir = path.join(PUBLIC_IMG_DIR, item.category);
  await fs.mkdir(rawCategoryDir, { recursive: true });
  await fs.mkdir(outCategoryDir, { recursive: true });

  const rawPath = path.join(rawCategoryDir, `${item.slug}${ext}`);
  await fs.writeFile(rawPath, workingBuf);

  const webpFilename = `${item.slug}.webp`;
  const webpOutPath = path.join(outCategoryDir, webpFilename);
  const quality = meta.hasAlpha
    ? QUALITY_MAP.transparent
    : QUALITY_MAP[item.kind] ?? 90;

  let finalBytes;
  if (meta.format === 'webp') {
    await fs.writeFile(webpOutPath, workingBuf);
    finalBytes = workingBuf.length;
  } else {
    const out = await sharp(workingBuf)
      .webp({
        quality,
        alphaQuality: meta.hasAlpha ? 100 : undefined,
        effort: 5,
      })
      .toBuffer();
    await fs.writeFile(webpOutPath, out);
    finalBytes = out.length;
  }

  let mobileSrc = null;
  if (item.kind === 'hero' && (meta.width || 0) > 1800) {
    const mobileFilename = `${item.slug}-mobile.webp`;
    const mobileOutPath = path.join(outCategoryDir, mobileFilename);
    if (meta.format === 'webp') {
      mobileSrc = `/assets/images/${item.category}/${webpFilename}`;
    } else {
      const mobOut = await sharp(workingBuf)
        .resize({ width: 1080, withoutEnlargement: true })
        .webp({
          quality: 88,
          alphaQuality: meta.hasAlpha ? 100 : undefined,
          effort: 5,
        })
        .toBuffer();
      await fs.writeFile(mobileOutPath, mobOut);
      mobileSrc = `/assets/images/${item.category}/${mobileFilename}`;
    }
  }

  return {
    id: item.id,
    category: item.category,
    src: `/assets/images/${item.category}/${webpFilename}`,
    mobileSrc,
    sourceUrl: workingUrl,
    width: meta.width || 0,
    height: meta.height || 0,
    originalFormat: meta.format || 'unknown',
    hasAlpha: Boolean(meta.hasAlpha),
    bytes: finalBytes,
  };
}

async function main() {
  await fs.mkdir(path.join(PUBLIC_IMG_DIR, 'details'), { recursive: true });
  await fs.mkdir(path.join(ROOT, 'public', 'assets', 'video'), { recursive: true });
  await fs.mkdir(path.join(ROOT, 'public', 'assets', 'sequences'), { recursive: true });
  await fs.mkdir(path.join(ROOT, 'public', 'assets', 'textures'), { recursive: true });
  await fs.mkdir(path.dirname(MANIFEST_PATH), { recursive: true });

  const results = [];
  const concurrency = 6;
  for (let i = 0; i < ASSETS.length; i += concurrency) {
    const batch = ASSETS.slice(i, i + concurrency);
    const settled = await Promise.all(
      batch.map(async (item) => {
        const record = await processAsset(item);
        console.log(
          `[OK] ${record.id.padEnd(28)} ${String(record.width).padStart(4)}x${String(record.height).padEnd(4)} ` +
            `${record.originalFormat.padEnd(5)} alpha=${String(record.hasAlpha).padEnd(5)} ` +
            `${Math.round(record.bytes / 1024)}KB -> ${record.src}`
        );
        return record;
      })
    );
    results.push(...settled);
  }

  const manifest = Object.fromEntries(results.map((r) => [r.id, r]));
  await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(`\nConverted ${results.length} verified Apple assets -> ${MANIFEST_PATH}`);
}

main().catch((err) => {
  console.error('Asset pipeline failed:', err);
  process.exit(1);
});
