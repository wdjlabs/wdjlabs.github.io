/**
 * WDJ Labs — Approved Public Web Applications Catalog
 *
 * EASY MAINTENANCE:
 * - Set `visible: false` to hide any app from the site without deleting it.
 * - Set `featured: true` to promote an app into the Flagship Bento Spotlight row.
 * - `coverImage` powers the futuristic visual photo card + inspector banner for each app.
 */

export const PROJECTS = [
  {
    id: 'maya-3d-ai-tutor',
    visible: true,
    featured: true,
    accent: 'cyan',
    icon: 'sparkles',
    coverImage: './assets/apps/maya-3d-ai-tutor.jpg',
    hudCode: 'THREE.JS // 3D VOICE AI',
    categories: ['ai'],
    primaryCategory: 'ai',
    statusBadges: ['Live', 'AI Powered'],
    liveUrl: 'https://wdjanuradha.github.io/maya-3d-ai-tutor/',
    repoUrl: 'https://github.com/wdjanuradha/maya-3d-ai-tutor',
    techStack: ['Three.js r186', 'TalkingHead', 'Web Audio API', 'Gemini API', 'ES Modules'],
    en: {
      title: 'Maya 3D AI',
      tagline:
        'Interactive 3D lip-synced female AI companion & English, Sinhala, and Singlish voice tutor.',
      whatItDoes:
        'Maya 3D AI renders a real-time 3D animated avatar directly in the browser with studio lighting, natural blinking, dynamic facial expressions, and audio-driven lip-sync across English, Sinhala, and Singlish conversations powered by Google Gemini.',
      whyIBuilt:
        'Practicing spoken English can feel intimidating for Sri Lankan learners. I built Maya as a zero-install, judgment-free 3D speaking partner that gives friendly Sinhala grammar tips and supports natural hands-free voice calls.',
      features: [
        'Real-time 3D .glb avatar with ARKit/Oculus viseme lip-sync powered by Three.js, TalkingHead & HeadAudio',
        'Hands-free Live Call Mode with Web Audio Voice Activity Detection (VAD) and instant speech interruption',
        '4 tailored tutor modes: English Teacher (with Sinhala tips), English Friend, Singlish Buddy & Roleplay presets',
        'Optional mirrored webcam Picture-in-Picture (PiP) vision awareness so Maya responds to expressions',
        'Neural Gemini female TTS voice synthesis with automatic unlimited browser voice fallback',
      ],
    },
    si: {
      title: 'Maya 3D AI',
      tagline:
        'සජීවී ත්‍රිමාණ තොල් චලනය සහිත AI මිතුරිය සහ ඉංග්‍රීසි, සිංහල, සිංග්ලිෂ් භාෂා ගුරුවරිය.',
      whatItDoes:
        'Maya 3D AI යනු Three.js සහ Google Gemini API භාවිතයෙන් බ්‍රව්සරය තුළම සජීවීව ක්‍රියාත්මක වන ත්‍රිමාණ AI චරිතයකි. ඉංග්‍රීසි, සිංහල සහ සිංග්ලිෂ් භාෂාවලින් ස්වභාවිකව කතාබහ කිරීමට සහ ඉංග්‍රීසි කථනය පුහුණු වීමට එය උපකාරී වේ.',
      whyIBuilt:
        'ශ්‍රී ලාංකික ඉගෙනුම්කරුවන්ට බියකින් තොරව ඉංග්‍රීසි කථනය පුහුණු වීම සඳහා සිංහල ව්‍යාකරණ පැහැදිලි කිරීම් සහ සජීවී හඬ ඇමතුම් පහසුකම් සහිත ත්‍රිමාණ AI ගුරුවරියක් ලෙස මෙය නිර්මාණය කළෙමි.',
      features: [
        'Three.js, TalkingHead සහ Web Audio භාවිතයෙන් සිංහල, ඉංග්‍රීසි සහ සිංග්ලිෂ් වචන සඳහා නිවැරදි තොල් චලනය',
        'අත නොතබා කතා කළ හැකි Live Call Mode (VAD ස්වයංක්‍රීය හඬ හඳුනාගැනීම)',
        'සිංහල උපදෙස් සහිත ඉංග්‍රීසි ගුරුවරිය, මිතුරිය, සිංග්ලිෂ් සගයා සහ සම්මුඛ පරීක්ෂණ පුහුණු ක්‍රම 4ක්',
        'වෙබ් කැමරා පෙරදසුන (PiP) මගින් පරිශීලකයාගේ ඉරියව් හඳුනාගැනීමේ හැකියාව',
        'Gemini ස්වභාවික කාන්තා හඬ සහ නොමිලේ බ්‍රව්සර් හඬ පහසුකම',
      ],
    },
  },
  {
    id: 'astro-blueprint-lk',
    visible: true,
    featured: true,
    accent: 'amber',
    icon: 'compass',
    coverImage: './assets/apps/astro-blueprint-lk.jpg',
    hudCode: 'SIDEREAL // 24P PDF',
    categories: ['analytics'],
    primaryCategory: 'analytics',
    statusBadges: ['Live', 'PDF Engine'],
    liveUrl: 'https://wdjanuradha.github.io/astro-blueprint-lk/',
    repoUrl: 'https://github.com/wdjanuradha/astro-blueprint-lk',
    techStack: ['ES Modules', 'pj-engine', 'Sidereal Ephemeris', 'A4 Print CSS', 'LocalStorage'],
    en: {
      title: 'Daiva Blueprint',
      tagline:
        'Sri Lankan Vedic astrology engine generating 12-chapter, 24-page Sinhala & English A4 PDF birth charts.',
      whatItDoes:
        'Daiva Blueprint (දෛව සැලැස්ම) computes authentic Lahiri ayanamsa sidereal planetary charts, Navamsha (D9), Vimshottari Dasha timelines, Panchang, and Sade Sati entirely client-side and outputs vector-crisp printable Sinhala Unicode & English A4 PDF reports.',
      whyIBuilt:
        'Most online horoscopes lock full reports behind paywalls or break Sinhala Unicode conjuncts when exporting PDFs. I engineered a privacy-first, historically accurate Sri Lankan astrology blueprint with native vector typography.',
      features: [
        'Authentic sidereal ephemeris calculations via pj-engine (Lahiri ayanamsa, whole-sign houses, D9, Vimshottari Dasha)',
        'Automatic historical Sri Lanka (Asia/Colombo) timezone shift support including 1996–2006 & 1942–1945 offsets',
        'Dual chart entry: automatic DOB/city calculation (45+ Sri Lankan cities) or manual 12-box Kotu chart + photo upload',
        'Vector-crisp 24-page A4 Sinhala Unicode PDF engine with Parchment & Gold and Celestial Dark themes',
        '100% client-side privacy with local report history and JSON backup export/restore',
      ],
    },
    si: {
      title: 'දෛව සැලැස්ම (Daiva Blueprint)',
      tagline:
        'පරිච්ඡේද 12ක, පිටු 24ක සිංහල සහ ඉංග්‍රීසි ජන්ම පත්‍ර PDF වාර්තා නිපදවන ශ්‍රී ලාංකික ජ්‍යෝතිෂ්‍ය යෙදුම.',
      whatItDoes:
        'දෛව සැලැස්ම යනු ලහිරි අයනාංශය මත පදනම්ව ලග්න කේන්දරය, නවාංශකය (D9), විංශෝත්තරී දශා, පංචාංගය සහ ඒරාෂ්ටක ගණනය කර පැහැදිලි A4 සිංහල යුනිකෝඩ් PDF වාර්තාවක් බ්‍රව්සරය තුළම සකසන යෙදුමකි.',
      whyIBuilt:
        'සිංහල අකුරු බිඳී යාමකින් තොරව සහ ගාස්තු ගෙවීමකින් තොරව, ශ්‍රී ලංකාවේ ඓතිහාසික වේලා වෙනස්කම් පවා නිවැරදිව සලකා සම්පූර්ණ ජන්ම පත්‍ර වාර්තාවක් ලබාගැනීම සඳහා මෙය නිර්මාණය කළෙමි.',
      features: [
        'pj-engine භාවිතයෙන් නිවැරදි සිද්ධාන්ත ගණනය කිරීම් (ලහිරි අයනාංශය, නවාංශක, විංශෝත්තරී දශා සහ ඒරාෂ්ටක)',
        '1996–2006 සහ 1942–1945 ශ්‍රී ලංකා ඓතිහාසික වේලා වෙනස්කම් ස්වයංක්‍රීයව හඳුනාගැනීම',
        'උපන් දිනය සහ නගර 45+ මගින් ස්වයංක්‍රීය ගණනය හෝ අතින් කොටු 12 කේන්දර සටහන ඇතුළත් කිරීම',
        'සිංහල යුනිකෝඩ් අකුරු බිඳී නොයන පිටු 24ක A4 PDF මුද්‍රණ පද්ධතිය (Parchment Gold & Celestial Dark)',
        'සියලු දත්ත ඔබගේ උපාංගය තුළම ආරක්ෂිතව සුරැකීම සහ JSON උපස්ථ පහසුකම',
      ],
    },
  },
  {
    id: 'lankadrive-copilot',
    visible: true,
    featured: true,
    accent: 'emerald',
    icon: 'navigation',
    coverImage: './assets/apps/lankadrive-copilot.jpg',
    hudCode: 'PWA // DASHCAM HUD',
    categories: ['pwa', 'ai'],
    primaryCategory: 'pwa',
    statusBadges: ['Live', 'PWA', 'AI Powered'],
    liveUrl: 'https://wdjanuradha.github.io/lankadrive-copilot/',
    repoUrl: 'https://github.com/wdjanuradha/lankadrive-copilot',
    techStack: ['PWA', 'Leaflet.js', 'MediaRecorder', 'IndexedDB', 'OpenStreetMap'],
    en: {
      title: 'LankaDrive AI',
      tagline:
        'Standalone smart dashcam, vision safety alerts, live mini-map & bilingual Sri Lankan GPS tour co-pilot PWA.',
      whatItDoes:
        'LankaDrive AI transforms any smartphone into an intelligent road co-pilot combining watermarked loop dashcam recording, auto impact-lock detection, heading-up dark mini-map, Sri Lanka road hazard alerts, and bilingual Sinhala/English audio tour commentary.',
      whyIBuilt:
        'Dedicated dashcams and smart road hazard assistants are expensive and rarely understand local Sri Lankan landmarks or Sinhala voice alerts. I built an installable PWA that runs right on an existing phone—even with an indoor Demo Drive simulator.',
      features: [
        'Watermarked telemetry loop dashcam recording with IndexedDB storage and G-force auto impact-locking',
        'Real-time 4 FPS canvas vision safety alerts, lane calibration guide & MediaPipe driver alertness monitor',
        'Heading-up CARTO Dark Matter Leaflet mini-map with Sri Lanka railway crossing, school zone & sharp curve alerts',
        '3-tier priority bilingual (SI+EN) voice engine announcing nearby OpenStreetMap POIs and Wikipedia audio facts',
        'Trip logger with LKR fuel cost estimator, GPX route export, and interactive indoor Demo Drive mode',
      ],
    },
    si: {
      title: 'LankaDrive AI',
      tagline:
        'ස්මාර්ට් ඩෑෂ්කැම්, මාර්ග ආරක්ෂක ඇඟවීම්, සජීවී සිතියම සහ සිංහල/ඉංග්‍රීසි සංචාරක සහායක PWA යෙදුම.',
      whatItDoes:
        'LankaDrive AI මගින් ඔබගේ ස්මාර්ට් දුරකථනය ස්වයංක්‍රීය ලූප් ඩෑෂ්කැම් පද්ධතියක්, මාර්ග අනතුරු ඇඟවීම් ලබාදෙන ආරක්ෂක සහායකයෙකු සහ ශ්‍රී ලංකාවේ ස්ථාන විස්තර කරන සජීවී GPS මාර්ගෝපදේශකයෙකු බවට පත් කරයි.',
      whyIBuilt:
        'ශ්‍රී ලංකාවේ මාර්ගවලට ගැලපෙන සිංහල හඬ ඇඟවීම්, දුම්රිය හරස් මාර්ග හා වංගු අනතුරු ඇඟවීම් සහ ඩෑෂ්කැම් පහසුකම් එකම නොමිලේ ජංගම PWA යෙදුමකින් ලබා දීමට මෙය නිර්මාණය කළෙමි.',
      features: [
        'වේගය සහ වේලාව සටහන් වන ලූප් ඩෑෂ්කැම් වීඩියෝ පටිගත කිරීම සහ හදිසි ගැටීම් ස්වයංක්‍රීයව සුරැකීම (IndexedDB)',
        'මාර්ග තීරු මාර්ගෝපදේශය, දෘශ්‍ය ආරක්ෂක ඇඟවීම් සහ රියදුරු අවධානය පරීක්ෂා කිරීමේ පද්ධතිය',
        'දුම්රිය හරස් මාර්ග, පාසල් කලාප සහ තියුණු වංගු හඳුනාගන්නා සජීවී Leaflet කුඩා සිතියම',
        'අවට ඇති වැදගත් ස්ථාන සහ Wikipedia තොරතුරු සිංහල සහ ඉංග්‍රීසි හඬින් පවසන සංචාරක සහායකයා',
        'ඉන්ධන වියදම් ගණනය, GPX සංචාර වාර්තා සහ නිවසේ සිටම පරීක්ෂා කළ හැකි Demo Drive ක්‍රමය',
      ],
    },
  },
  {
    id: 'crypto-signal-app',
    visible: true,
    featured: false,
    accent: 'indigo',
    icon: 'trending-up',
    coverImage: './assets/apps/crypto-signal-app.jpg',
    hudCode: 'QUANT // TOP 100',
    categories: ['analytics', 'ai'],
    primaryCategory: 'analytics',
    statusBadges: ['Live', 'AI Powered'],
    liveUrl: 'https://wdjanuradha.github.io/crypto-signal-app/',
    repoUrl: 'https://github.com/wdjanuradha/crypto-signal-app',
    techStack: ['Tailwind CSS', 'TradingView', 'Gemini AI', 'RSS Intel', 'JavaScript'],
    en: {
      title: 'NexusAI Crypto Terminal',
      tagline:
        'Automated geopolitical news & technical candlestick crypto signal screener across Top 100 assets.',
      whatItDoes:
        'NexusAI combines live TradingView charting, automated global geopolitical RSS sentiment analysis, and Gemini AI evaluation to surface actionable Buy/Sell radar alerts and track verified signal win/loss performance.',
      whyIBuilt:
        'Crypto prices react rapidly to both chart structure and macro geopolitical catalysts. I built NexusAI to fuse live market news sentiment with technical screening inside one dark trading terminal.',
      features: [
        'Real-time Top 100 cryptocurrency screener detecting Strong Buy and Buy-the-Dip flips',
        'Automated geopolitical & macro RSS intelligence wire with live bullish/bearish sentiment gauge',
        'Embedded TradingView advanced candlestick charts with instant radar jump-to-chart',
        'Verified signal accuracy & win/loss tracker with optional audio radar alerts and Sinhala toggle',
      ],
    },
    si: {
      title: 'NexusAI ක්‍රිප්ටෝ සංඥා පද්ධතිය',
      tagline:
        'ලෝක දේශපාලන පුවත් සහ තාක්ෂණික ප්‍රස්තාර විශ්ලේෂණය කරන ස්වයංක්‍රීය ක්‍රිප්ටෝ සංඥා පර්යන්තය.',
      whatItDoes:
        'NexusAI යනු TradingView සජීවී ප්‍රස්තාර, ස්වයංක්‍රීය ගෝලීය RSS පුවත් විශ්ලේෂණය සහ Gemini AI තාක්ෂණය එක් කර Top 100 ක්‍රිප්ටෝ මුදල් සඳහා වෙළඳ සංඥා ලබාදෙන පර්යන්තයකි.',
      whyIBuilt:
        'වෙළඳපොළ ප්‍රස්තාර සහ ගෝලීය පුවත් බලපෑම එකම තිරයක් තුළ ක්ෂණිකව නිරීක්ෂණය කිරීම සඳහා මෙම විශ්ලේෂණ මෙවලම නිර්මාණය කළෙමි.',
      features: [
        'ප්‍රමුඛ ක්‍රිප්ටෝ මුදල් 100ක් සජීවීව පරීක්ෂා කරන Strong Buy සහ Buy-the-Dip රේඩාර් පද්ධතිය',
        'ස්වයංක්‍රීය ගෝලීය RSS පුවත් ප්‍රවාහය සහ Macro Sentiment අවදානම් මාපකය',
        'TradingView උසස් කැන්ඩල්ස්ටික් ප්‍රස්තාර සහ ශබ්ද ඇඟවීම් පද්ධතිය',
        'සංඥා නිවැරදිතාවය (Win/Loss) මැන බලන ට්‍රැකර් පද්ධතිය සහ සිංහල භාෂා සහය',
      ],
    },
  },
  {
    id: 'heic-viewer',
    visible: true,
    featured: false,
    accent: 'sky',
    icon: 'image',
    coverImage: './assets/apps/heic-viewer.jpg',
    hudCode: 'LOCAL // HEIC → JPG',
    categories: ['pwa'],
    primaryCategory: 'pwa',
    statusBadges: ['Live', 'Client-Side'],
    liveUrl: 'https://wdjanuradha.github.io/heic-viewer/',
    repoUrl: 'https://github.com/wdjanuradha/heic-viewer',
    techStack: ['Tailwind CSS', 'heic2any', 'File API', 'HTML5'],
    en: {
      title: 'HEIC Image Viewer',
      tagline:
        'Privacy-first in-browser Apple HEIC/HEIF image viewer and instant client-side JPEG converter.',
      whatItDoes:
        'Lets users drag and drop iPhone HEIC/HEIF photos (up to 50MB), preview them immediately on any Windows/desktop browser, and download standard JPEGs with zero server uploads.',
      whyIBuilt:
        'Opening iPhone HEIC photos on Windows often requires paid codecs or uploading private photos to sketchy converter sites. I wanted a clean, 100% local browser converter.',
      features: [
        '100% client-side conversion using heic2any — photos never leave your device',
        'Supports drag-and-drop or file picker for HEIC and HEIF images up to 50MB',
        'Instant full-resolution preview with one-click standard JPEG download',
        'Clean, distraction-free responsive Tailwind CSS interface',
      ],
    },
    si: {
      title: 'HEIC ඡායාරූප නරඹනය',
      tagline:
        'සර්වර් වෙත උඩුගත නොකර බ්‍රව්සරය තුළම Apple HEIC ඡායාරූප බැලීම සහ JPEG බවට පරිවර්තනය.',
      whatItDoes:
        'iPhone මගින් ගන්නා HEIC/HEIF ඡායාරූප (50MB දක්වා) ඕනෑම පරිගණක බ්‍රව්සරයකින් ක්ෂණිකව නැරඹීමට සහ JPEG ලෙස බාගත කිරීමට ඉඩ සලසන ආරක්ෂිත මෙවලමකි.',
      whyIBuilt:
        'පුද්ගලික ඡායාරූප අන්තර්ජාල වෙබ් අඩවි වෙත උඩුගත නොකර, පරිගණකය තුළම ආරක්ෂිතව HEIC ගොනු විවෘත කරගැනීම සඳහා මෙය සකස් කළෙමි.',
      features: [
        'heic2any මගින් 100% ඔබගේ උපාංගය තුළම පරිවර්තනය — ඡායාරූප සර්වර් වෙත නොයවයි',
        '50MB දක්වා HEIC සහ HEIF ඡායාරූප Drag & Drop කිරීමේ පහසුකම',
        'ක්ෂණික පෙරදසුන සහ එක් ක්ලික් කිරීමකින් JPEG ලෙස බාගත කිරීම',
        'සරල සහ වේගවත් Tailwind CSS අතුරුමුහුණත',
      ],
    },
  },
  {
    id: 'parking-app',
    visible: true,
    featured: false,
    accent: 'blue',
    icon: 'car',
    coverImage: './assets/apps/parking-app.jpg',
    hudCode: 'SMART LOT // LKR',
    categories: ['pwa'],
    primaryCategory: 'pwa',
    statusBadges: ['Live', 'Utility'],
    liveUrl: 'https://wdjanuradha.github.io/parking-app/',
    repoUrl: 'https://github.com/wdjanuradha/parking-app',
    techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'LocalStorage'],
    en: {
      title: 'Smart Parking Manager',
      tagline:
        'Fast mobile-friendly vehicle parking check-in, live occupancy tracker, and LKR checkout billing utility.',
      whatItDoes:
        'Streamlines small parking lot operations in Sri Lanka by logging vehicle plate numbers, differentiating Cars/Vans/Three-Wheelers and Motorbikes, tracking parked timestamps, and computing instant LKR checkout summaries.',
      whyIBuilt:
        'Paper parking tickets get lost and slow down queues. I created a lightweight zero-dependency web app that any parking attendant can run on a basic phone.',
      features: [
        'Quick Sri Lankan vehicle number entry with category presets (Car/Van/Three-Wheeler & Motorbike)',
        'Live Currently Parked vehicle dashboard showing active entries at a glance',
        'One-tap checkout modal with automatic Sri Lankan Rupee (Rs.) fee calculation',
        'Ultra-lightweight single-file web utility designed for touch screens',
      ],
    },
    si: {
      title: 'ස්මාර්ට් රථගාල් කළමනාකරු',
      tagline:
        'වාහන ඇතුළුවීම, නවතා ඇති වාහන පරීක්ෂාව සහ රුපියල් ගාස්තු ගණනය කරන සරල රථගාල් මෙවලම.',
      whatItDoes:
        'ශ්‍රී ලංකාවේ කුඩා රථගාල් සඳහා වාහන අංක, වාහන වර්ගය සහ පැමිණි වේලාව සටහන් කර පිටවීමේදී ගාස්තුව ක්ෂණිකව ගණනය කරන ජංගම වෙබ් යෙදුමකි.',
      whyIBuilt:
        'කඩදාසි ටිකට්පත් වෙනුවට ඕනෑම ජංගම දුරකථනයකින් ඉක්මනින් සහ නිවැරදිව රථගාල් කටයුතු කළමනාකරණය කිරීමට මෙය නිර්මාණය කළෙමි.',
      features: [
        'කාර්/වෑන්/ත්‍රීරෝද රථ සහ යතුරුපැදි සඳහා වෙනම ගාස්තු සැකසුම් සහිත වාහන ඇතුළත් කිරීම',
        'දැනට නවතා ඇති සියලු වාහන ක්ෂණිකව බලාගත හැකි පුවරුව',
        'පිටවීමේදී රුපියල් (Rs.) ගාස්තුව පෙන්වන Checkout සාරාංශ කවුළුව',
        'ඕනෑම දුරකථනයක වේගවත්ව ක්‍රියාත්මක වන සැහැල්ලු නිර්මාණය',
      ],
    },
  },
  {
    id: 'camp-face-system',
    visible: true,
    featured: false,
    accent: 'rose',
    icon: 'shield-check',
    coverImage: './assets/apps/camp-face-system.jpg',
    hudCode: 'BIOMETRIC // VISION',
    categories: ['iot', 'ai'],
    primaryCategory: 'iot',
    statusBadges: ['Live', 'AI Powered'],
    liveUrl: 'https://wdjanuradha.github.io/camp-face-system/',
    repoUrl: 'https://github.com/wdjanuradha/camp-face-system',
    techStack: ['face-api.js', 'Supabase', 'EmailJS', 'WebRTC', 'JavaScript'],
    en: {
      title: 'AI Guardian — Face & Perimeter',
      tagline:
        'Bilingual tactical biometric access control, perimeter sensor map & live operations security HUD.',
      whatItDoes:
        'A full-featured browser security prototype combining neural facial recognition (face-api.js), Supabase personnel/log syncing, perimeter sensor zone visualization, external display mirroring, and instant EmailJS security alerts.',
      whyIBuilt:
        'Built as an integrated smart-security proof of concept demonstrating how browser AI biometrics, cloud databases, and physical perimeter sensors can work together with a Sinhala + English command interface.',
      features: [
        'Browser-based biometric facial enrollment and real-time target matching via face-api.js',
        'Interactive tactical perimeter sensor grid (North/East/South/West) & emergency lockdown controls',
        'Cloud-backed personnel management and daily access pass/denied logs powered by Supabase',
        'External judge/monitor display panel support and automated EmailJS security alert dispatching',
      ],
    },
    si: {
      title: 'AI Guardian — මුහුණු හඳුනාගැනීමේ ආරක්ෂක පද්ධතිය',
      tagline:
        'මුහුණු හඳුනාගැනීම, පරිමිති සංවේදක සිතියම සහ සජීවී මෙහෙයුම් පුවරුව සහිත ස්මාර්ට් ආරක්ෂක පද්ධතිය.',
      whatItDoes:
        'face-api.js මුහුණු හඳුනාගැනීම, Supabase දත්ත සමුදාය, පරිමිති සංවේදක සිතියම සහ EmailJS හදිසි ඇඟවීම් එක් කර සකස් කළ ද්විභාෂා ආරක්ෂක කළමනාකරණ පද්ධතියකි.',
      whyIBuilt:
        'බ්‍රව්සරය මත පදනම් වූ AI ජෛවමිතික හඳුනාගැනීම, වලාකුළු දත්ත ගබඩාව සහ භෞතික සංවේදක එකම සිංහල/ඉංග්‍රීසි පාලන පුවරුවකට ගෙන ඒම සඳහා මෙය නිර්මාණය කළෙමි.',
      features: [
        'face-api.js භාවිතයෙන් ජෛව දත්ත ඇතුළත් කිරීම සහ සජීවී මුහුණු හඳුනාගැනීම',
        'පරිමිති සංවේදක ජාල සිතියම සහ හදිසි අගුලු දැමීමේ (Base Lockdown) පාලනය',
        'Supabase මගින් සාමාජික තොරතුරු සහ දෛනික ඇතුළුවීම් වාර්තා සුරැකීම',
        'බාහිර නිරීක්ෂණ තිර පහසුකම සහ EmailJS ස්වයංක්‍රීය අනතුරු ඇඟවීම්',
      ],
    },
  },
  {
    id: 'camp-vehicle-plate-detector',
    visible: true,
    featured: false,
    accent: 'violet',
    icon: 'scan-line',
    coverImage: './assets/apps/camp-vehicle-plate-detector.jpg',
    hudCode: 'OCR // NIGHT VISION',
    categories: ['ai', 'iot'],
    primaryCategory: 'ai',
    statusBadges: ['Live', 'AI Powered'],
    liveUrl: 'https://wdjanuradha.github.io/Camp-Vehicle-Plate-Detector/',
    repoUrl: 'https://github.com/wdjanuradha/Camp-Vehicle-Plate-Detector',
    techStack: ['Tesseract.js OCR', 'Camera API', 'Speech Synthesis', 'JavaScript'],
    en: {
      title: 'AI Guardian — Plate Scanner',
      tagline:
        'Optical camera vehicle license plate OCR scanner with night vision filter, whitelist alerts & voice feedback.',
      whatItDoes:
        'Uses the device camera and Tesseract.js OCR right in the browser to capture vehicle license plates, verify them against approved or watchlist registries, log entry/exit movements, and announce voice alerts.',
      whyIBuilt:
        'Designed as a companion gate-security scanner so vehicle movements can be digitized rapidly on mobile hardware without expensive ANPR camera rigs.',
      features: [
        'Real-time camera capture & client-side optical license plate recognition via Tesseract.js',
        'Torch/flashlight toggle, enhanced Night Vision camera mode, and guided alignment frame',
        'Approved whitelist & watchlist verification with instant Sinhala/English voice alerts and panic alarm',
        'Gate entry/exit categorization across 6 vehicle types with editable verification logs',
      ],
    },
    si: {
      title: 'AI Guardian — වාහන අංක තහඩු ස්කෑනරය',
      tagline:
        'කැමරා OCR තාක්ෂණය, රාත්‍රී දර්ශන ක්‍රමය සහ හඬ ඇඟවීම් සහිත වාහන අංක තහඩු හඳුනාගැනීමේ පද්ධතිය.',
      whatItDoes:
        'උපාංගයේ කැමරාව සහ Tesseract.js OCR භාවිතයෙන් වාහන අංක තහඩු ස්කෑන් කර අනුමත හෝ අවදානම් ලැයිස්තු සමඟ සසඳා ඇතුළුවීම් සහ පිටවීම් සටහන් කරන යෙදුමකි.',
      whyIBuilt:
        'මිල අධික ANPR කැමරා නොමැතිව සාමාන්‍ය ජංගම උපාංගයකින් ගේට්ටු ආරක්ෂක වාහන ලියාපදිංචිය වේගවත් කිරීම සඳහා මෙය නිර්මාණය කළෙමි.',
      features: [
        'Tesseract.js OCR තාක්ෂණය මගින් බ්‍රව්සරය තුළම වාහන අංක තහඩු හඳුනාගැනීම',
        'ආලෝක පහන (Torch), රාත්‍රී දර්ශන ක්‍රමය සහ නිවැරදි ස්කෑන් රාමුව',
        'අනුමත සහ අවදානම් වාහන ලැයිස්තු පරීක්ෂාව, හඬ දැනුම්දීම් සහ හදිසි අනතුරු ඇඟවීම',
        'වාහන වර්ග 6ක් යටතේ ඇතුළුවීම්/පිටවීම් වාර්තා සුරැකීම සහ සංස්කරණය',
      ],
    },
  },
  {
    id: 'kandawala-gr-converter',
    visible: true,
    featured: false,
    accent: 'teal',
    icon: 'map-pin',
    coverImage: './assets/apps/kandawala-gr-converter.jpg',
    hudCode: 'TOPO // KANDAWALA',
    categories: ['iot'],
    primaryCategory: 'iot',
    statusBadges: ['Live', 'GIS Tool'],
    liveUrl: 'https://wdjanuradha.github.io/Kandawala-GR-Converter/',
    repoUrl: 'https://github.com/wdjanuradha/Kandawala-GR-Converter',
    techStack: ['Proj4js', 'Leaflet.js', 'Kandawala Datum', 'HTML5'],
    en: {
      title: 'Kandawala GR Converter',
      tagline:
        'Auto-expanding Sri Lanka 6/8-figure Kandawala Grid Reference to WGS84 & Google Maps converter.',
      whatItDoes:
        'Converts 6-figure and 8-figure Sri Lankan military-style Kandawala Grid References into accurate WGS84 latitude/longitude using official Kandawala datum TOWGS84 parameters, plotting results on a live Leaflet map.',
      whyIBuilt:
        'Field navigation in Sri Lanka often bridges legacy paper topo maps (Kandawala grid) with modern smartphone GPS (Google Maps). This tool eliminates manual math errors in seconds.',
      features: [
        'Smart auto-expansion for 6-figure and 8-figure Kandawala Grid References',
        'Official Sri Lanka Kandawala datum projection with accurate TOWGS84 shift via Proj4js',
        'Interactive Leaflet map preview showing exact converted coordinates',
        'Instant copyable WGS84 coordinates and direct Google Maps launch link',
      ],
    },
    si: {
      title: 'කඳවල GR පරිවර්තකය',
      tagline:
        'ශ්‍රී ලංකා අංක 6/8 කඳවල ග්‍රිඩ් සැඳහුම් WGS84 සහ Google Maps වෙත පරිවර්තනය කරන GIS මෙවලම.',
      whatItDoes:
        'නිල කඳවල දත්ත පද්ධතිය (TOWGS84 shift) භාවිතයෙන් අංක 6 සහ 8 ග්‍රිඩ් සැඳහුම් නිවැරදි WGS84 අක්ෂාංශ/දේශාංශ බවට පත් කර Leaflet සිතියමේ පෙන්වන මෙවලමකි.',
      whyIBuilt:
        'ශ්‍රී ලංකාවේ භූමි සිතියම් ග්‍රිඩ් අංක ක්ෂණිකව Google Maps වෙත පරිවර්තනය කර ක්ෂේත්‍ර සංචාලනය පහසු කිරීම සඳහා මෙය නිර්මාණය කළෙමි.',
      features: [
        'අංක 6 සහ අංක 8 කඳවල ග්‍රිඩ් සැඳහුම් ස්වයංක්‍රීයව විහිදුවා ගණනය කිරීම',
        'Proj4js මගින් නිල කඳවල TOWGS84 පරිවර්තන නිරවද්‍යතාවය',
        'පරිවර්තනය කළ ස්ථානය පෙන්වන සජීවී Leaflet සිතියම් පෙරදසුන',
        'පහසුවෙන් පිටපත් කළ හැකි WGS84 ඛණ්ඩාංක සහ Google Maps සබැඳිය',
      ],
    },
  },
  {
    id: 'sl-grid-converter',
    visible: true,
    featured: false,
    accent: 'cyan',
    icon: 'globe',
    coverImage: './assets/apps/sl-grid-converter.jpg',
    hudCode: 'EPSG:5235 // SLD99',
    categories: ['iot'],
    primaryCategory: 'iot',
    statusBadges: ['Live', 'GIS Tool'],
    liveUrl: 'https://wdjanuradha.github.io/sl-grid-converter/',
    repoUrl: 'https://github.com/wdjanuradha/sl-grid-converter',
    techStack: ['Proj4js', 'EPSG:5235', 'EPSG:5234', 'UTM 44N'],
    en: {
      title: 'Sri Lanka Grid Converter',
      tagline:
        'High-tech coordinate converter translating Lat/Lon into Kandawala (EPSG:5235), SLD99 (EPSG:5234) & UTM 44N.',
      whatItDoes:
        'Accepts Decimal Degrees (DD) or Degrees-Minutes-Seconds (DMS) coordinates and converts them simultaneously into Sri Lanka Kandawala, SLD99, UTM Zone 44N, and 4/6/8-figure military grid references.',
      whyIBuilt:
        'Surveyors, engineers, and outdoor navigators frequently switch between WGS84, SLD99, and Kandawala projections. I built a sleek, offline-ready multi-datum converter with one-click copy actions.',
      features: [
        'Flexible Lat/Lon input accepting both Decimal Degrees (DD) and DMS formats',
        'Multi-datum output supporting Kandawala (EPSG:5235), SLD99 (EPSG:5234) & UTM 44N (EPSG:32644)',
        'Selectable 4-figure, 6-figure, and 8-figure Grid Reference precision',
        'One-click quick actions to copy GR, Easting/Northing, or open direct Maps preview',
      ],
    },
    si: {
      title: 'ශ්‍රී ලංකා ග්‍රිඩ් පරිවර්තකය',
      tagline:
        'අක්ෂාංශ/දේශාංශ Kandawala (EPSG:5235), SLD99 (EPSG:5234) සහ UTM 44N වෙත පරිවර්තනය කරන උසස් මෙවලම.',
      whatItDoes:
        'Decimal Degrees (DD) හෝ DMS ඛණ්ඩාංක ඇතුළත් කළ විට ශ්‍රී ලංකා Kandawala, SLD99, UTM 44N සහ අංක 4/6/8 ග්‍රිඩ් සැඳහුම් ක්ෂණිකව ගණනය කර දෙන නවීන GIS මෙවලමකි.',
      whyIBuilt:
        'මිනින්දෝරු, ඉංජිනේරු සහ ක්ෂේත්‍ර කටයුතුවලදී WGS84, SLD99 සහ Kandawala පද්ධති අතර ඉක්මනින් මාරු වීම පහසු කිරීම සඳහා මෙය සකස් කළෙමි.',
      features: [
        'Decimal Degrees (DD) සහ DMS ආකෘති දෙකෙන්ම ඛණ්ඩාංක ඇතුළත් කිරීමේ හැකියාව',
        'Kandawala (EPSG:5235), SLD99 (EPSG:5234) සහ UTM 44N (EPSG:32644) පරිවර්තන සහය',
        'අංක 4, 6 සහ 8 ග්‍රිඩ් සැඳහුම් නිරවද්‍යතා තේරීම',
        'GR, Easting/Northing සහ සිතියම් සබැඳිය එක් ක්ලික් කිරීමකින් පිටපත් කිරීම',
      ],
    },
  },
  {
    id: 'age-calculator',
    visible: true,
    featured: false,
    accent: 'emerald',
    icon: 'calendar-clock',
    coverImage: './assets/apps/age-calculator.jpg',
    hudCode: 'CHRONO // EXACT',
    categories: ['pwa'],
    primaryCategory: 'pwa',
    statusBadges: ['Live', 'Utility'],
    liveUrl: 'https://wdjanuradha.github.io/Age_Calculator/',
    repoUrl: 'https://github.com/wdjanuradha/Age_Calculator',
    techStack: ['HTML5', 'CSS3', 'Vanilla JS'],
    en: {
      title: 'Precision Age Calculator',
      tagline:
        'Instant exact age breakdown in years, months, days, hours, minutes, and seconds for any target date.',
      whatItDoes:
        'Calculates exact chronological age between a Date of Birth and any chosen target date—handling leap years accurately and displaying multi-unit breakdowns cleanly.',
      whyIBuilt:
        'Filling official forms, applications, or checking exact age milestones on a future/past date should take two seconds without ads or clutter.',
      features: [
        'Exact age calculation in years, months, and days with leap-year accuracy',
        'Detailed unit breakdown spanning total days, hours, minutes, and seconds',
        'Custom "Age at the Date of" selector for past or future date calculations',
        'Instant zero-dependency performance across desktop and mobile browsers',
      ],
    },
    si: {
      title: 'නිවැරදි වයස් ගණකය',
      tagline:
        'ඕනෑම දිනයකට අදාළව වසර, මාස, දින, පැය, මිනිත්තු සහ තත්පර වලින් නිවැරදි වයස ගණනය කරන්න.',
      whatItDoes:
        'උපන් දිනය සහ තෝරාගත් ඕනෑම දිනයක් අතර නිවැරදි වයස අධික අවුරුදු පවා සලකා වසර, මාස, දින, පැය සහ තත්පර ලෙස පෙන්වන වේගවත් වෙබ් මෙවලමකි.',
      whyIBuilt:
        'රජයේ පෝරම සහ අයදුම්පත් පිරවීමේදී වෙළඳ දැන්වීම් රහිතව නිවැරදි වයස ක්ෂණිකව සොයාගැනීමට මෙය නිර්මාණය කළෙමි.',
      features: [
        'අධික අවුරුදු නිරවද්‍යතාවය සහිතව වසර, මාස සහ දින ගණනය',
        'මුළු දින, පැය, මිනිත්තු සහ තත්පර වලින් සම්පූර්ණ වයස් විශ්ලේෂණය',
        'අතීත හෝ අනාගත ඕනෑම දිනයකට අදාළව වයස පරීක්ෂා කිරීමේ පහසුකම',
        'ජංගම සහ පරිගණක බ්‍රව්සර් සඳහා ක්ෂණික ක්‍රියාකාරීත්වය',
      ],
    },
  },
];
