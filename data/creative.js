/**
 * WDJ Labs — Digital Creative Corner Channels
 *
 * EASY MAINTENANCE:
 * - Set `visible: false` to hide any channel without modifying layout code.
 * - Set `featured: true` to highlight a channel.
 * - Add or update platform links inside `data/config.js`.
 */

import { SITE_CONFIG } from './config.js';

export const CREATIVE_CHANNELS = [
  {
    id: 'wdj-vlogs',
    visible: true,
    featured: true,
    accent: 'emerald',
    visualTheme: 'vlogs',
    coverImage: './assets/creative/wdj-vlogs.jpg',
    icon: 'compass',
    en: {
      name: 'WDJ_Vlogs',
      badge: 'Solo Traveler',
      tagline: 'Cinematic solo travel stories across Sri Lanka’s hidden heritage & wild landscapes.',
      description:
        'From misty highland ridges and ancient ruins to quiet coastal roads, WDJ_Vlogs documents authentic solo exploration across Sri Lanka — capturing unscripted journeys, local culture, and scenic trails.',
      highlights: ['Sri Lanka Heritage', 'Solo Exploration', '4K Scenic Trails'],
    },
    si: {
      name: 'WDJ_Vlogs',
      badge: 'තනි සංචාරක',
      tagline: 'ශ්‍රී ලංකාවේ සැඟවුණු උරුමයන් සහ සොබාදහම ගවේෂණය කරන සිනමාත්මක සංචාරක වීඩියෝ.',
      description:
        'මීදුමෙන් වැසුණු කඳු මුදුන්, පුරාණ උරුමයන් සහ නිස්කලංක වෙරළ තීරයන් ඔස්සේ ශ්‍රී ලංකාවේ සැබෑ සුන්දරත්වය සහ සංස්කෘතිය තනි සංචාරක ඇසින් ලොවට ගෙන එන වීඩියෝ නාලිකාවයි.',
      highlights: ['ශ්‍රී ලංකා උරුමය', 'තනි සංචාර', 'ස්වභාවික මංපෙත්'],
    },
    platforms: [
      {
        name: 'YouTube',
        brand: 'youtube',
        url: SITE_CONFIG.vlogsYoutubeUrl,
      },
      {
        name: 'TikTok',
        brand: 'tiktok',
        url: SITE_CONFIG.tiktokUrl,
      },
      {
        name: 'Instagram',
        brand: 'instagram',
        url: SITE_CONFIG.instagramUrl,
      },
      {
        name: 'Facebook',
        brand: 'facebook',
        url: SITE_CONFIG.facebookUrl,
      },
    ],
  },
  {
    id: 'pexels-stock-media',
    visible: true,
    featured: true,
    accent: 'cyan',
    visualTheme: 'pexels',
    coverImage: './assets/creative/pexels-studio.jpg',
    icon: 'camera',
    en: {
      name: 'Pexels Photography & Visuals',
      badge: 'Free Stock Portfolio',
      tagline: 'Curated high-resolution photography & atmospheric visual captures published freely on Pexels.',
      description:
        'A growing collection of crisp landscapes, golden-hour skies, architectural details, and creative visuals photographed across Sri Lanka and shared with creators worldwide under the free Pexels license.',
      highlights: ['High-Res Photography', 'Free Creative License', 'Sri Lankan Visuals'],
    },
    si: {
      name: 'Pexels ඡායාරූප සහ දෘශ්‍ය එකතුව',
      badge: 'නොමිලේ ඡායාරූප එකතුව',
      tagline: 'ලොව පුරා නිර්මාණකරුවන්ට නොමිලේ භාවිතා කළ හැකි උසස් තත්ත්වයේ Pexels ඡායාරූප.',
      description:
        'ශ්‍රී ලංකාවේ ස්වභාවික දර්ශන, වාස්තු විද්‍යාත්මක අංග සහ නිර්මාණශීලී දෘශ්‍ය සටහන් Pexels හරහා ලොව පුරා නිර්මාණකරුවන් වෙනුවෙන් නොමිලේ බෙදාගන්නා ඡායාරූප එකතුවයි.',
      highlights: ['උසස් තත්ත්වයේ ඡායාරූප', 'නොමිලේ බලපත්‍රය', 'ශ්‍රී ලංකා දර්ශන'],
    },
    platforms: [
      {
        name: 'Pexels',
        brand: 'pexels',
        url: SITE_CONFIG.pexelsUrl,
      },
      {
        name: 'Instagram',
        brand: 'instagram',
        url: SITE_CONFIG.instagramUrl,
      },
    ],
  },
];
