/**
 * WDJ Labs — Playable Web Games Catalog (Games Corner)
 *
 * EASY MAINTENANCE:
 * - Set `visible: false` to hide any game from the Games Corner without deleting it.
 * - Set `featured: true` to highlight a game with the Featured Game badge.
 * - Add new browser games by appending objects using the exact schema below.
 */

export const GAMES = [
  {
    id: 'lanka-marksman',
    visible: true,
    featured: true,
    accent: 'magenta',
    icon: 'gamepad-2',
    coverImage: './assets/apps/lanka-marksman.jpg',
    hudCode: 'CANVAS 2D // 20 LEVELS',
    statusBadges: ['Live', 'HTML5 Game', 'EN / සිංහල'],
    gameTags: {
      en: ['Arcade', '20 Levels', '8 Weapons', 'Mobile Friendly', 'Leaderboard'],
      si: ['ආකේඩ්', 'මට්ටම් 20', 'ආයුධ 8ක්', 'ජංගම හිතකාමී', 'ලකුණු පුවරුව'],
    },
    liveUrl: 'https://wdjanuradha.github.io/lanka-marksman/',
    repoUrl: 'https://github.com/wdjanuradha/lanka-marksman',
    techStack: ['HTML5 Canvas 2D', 'Web Audio API', 'Custom SVG Weapons', 'ES6 Modules', 'LocalStorage'],
    en: {
      title: 'Lanka Marksman',
      tagline:
        'High-graphics HTML5 shooting & archery range with 20 levels, 8 unlockable weapons, dynamic wind physics, and 2.2x sniper zoom.',
      whatItDoes:
        'Lanka Marksman is a zero-backend High-DPI Canvas 2D shooting and archery experience set across 4 scenic chapters—from Sunset Bottle Alley and Neon Night Carnival to Sri Lankan Misty Highland archery ranges and the Pro Marksman Tactical Arena.',
      whyIBuilt:
        'I wanted to build an instant-load browser shooter & archery game with crisp vector weapons, authentic arrow-arc and crosswind physics, bilingual EN/Sinhala UI, and smooth touch controls for Sri Lankan mobile gamers.',
      howToPlay: [
        'Desktop: Aim with Mouse, Left-Click to fire (hold to draw bow), Right-Click or Shift for 2.2x Sniper Scope, R to reload, 1–8 or Scroll to switch weapons, and P / Esc to pause.',
        'Mobile & Tablet: Drag on the left/center screen for offset precision aiming, tap or hold the right-thumb Fire / Draw tension ring, and use on-screen Reload & Scope buttons.',
        'Tip: Watch highland wind flags during Archery chapters and avoid red "No-Shoot" danger wedges in Carnival Spin.',
      ],
      features: [
        '4 scenic visual chapters spanning 20 progressive levels plus an Endless Arcade Mode',
        '8 distinct unlockable firearms & bows including Recurve Bow, Carbon Compound Bow, Shotgun, SMG, and Heavy .50 Sniper Rifle',
        'Real-time crosswind physics, arrow arc ballistics, interactive 2.2x optical sniper zoom & slow-mo steady aim',
        'Procedural Web Audio API sound synthesis, bilingual English / සිංහල UI, and haptic mobile feedback',
        'Island-wide Sri Lankan leaderboard, JSON save export/import, and downloadable PNG Score Cards for sharing',
      ],
    },
    si: {
      title: 'ලංකා මාර්ක්ස්මන් (Lanka Marksman)',
      tagline:
        'මට්ටම් 20ක්, ආයුධ 8ක්, සුළං භෞතික විද්‍යාව සහ 2.2x ස්නයිපර් සූම් සහිත උසස් ග්‍රැෆික් වෙබ් වෙඩි තැබීමේ සහ දුනු ශිල්ප ක්‍රීඩාව.',
      whatItDoes:
        'Lanka Marksman යනු High-DPI HTML5 Canvas 2D භාවිතයෙන් බ්‍රව්සරය තුළම සෘජුවම ක්‍රීඩා කළ හැකි වෙඩි තැබීමේ සහ දුනු විදීමේ ක්‍රීඩාවකි. දර්ශනීය පරිච්ඡේද 4ක් යටතේ මට්ටම් 20ක් සහ Endless Arcade ක්‍රමය මෙහි අඩංගු වේ.',
      whyIBuilt:
        'අමතර ඇප් බාගත කිරීමකින් තොරව පරිගණකයෙන් සහ ජංගම දුරකථනයෙන් ඉහළ ග්‍රැෆික්, සිංහල/ඉංග්‍රීසි අතුරුමුහුණත සහ නිරවද්‍ය දුනු/ස්නයිපර් භෞතික විද්‍යාව අත්විඳීම සඳහා මෙය නිර්මාණය කළෙමි.',
      howToPlay: [
        'පරිගණකය: මවුසයෙන් ඉලක්ක කරන්න, වම් ක්ලික් මගින් වෙඩි තබන්න (දුන්න ඇදීමට ඔබාගෙන සිටින්න), දකුණු ක්ලික් හෝ Shift මගින් 2.2x Sniper Scope, R මගින් Reload, 1–8 මගින් ආයුධ මාරු කරන්න.',
        'ජංගම දුරකථනය: වම්/මැද තිරය ඇද ඉලක්කය සකසන්න, දකුණු ඇඟිල්ලෙන් FIRE / DRAW බොත්තම ඔබන්න, Reload සහ Scope බොත්තම් භාවිතා කරන්න.',
        'ඉඟිය: කඳුකර දුනු විදීමේ මට්ටම්වල සුළං කොඩියේ දිශාව බලන්න සහ Carnival මට්ටම්වල රතු අනතුරුදායක ඉලක්කවලට වෙඩි තැබීමෙන් වළකින්න.',
      ],
      features: [
        'Bottle Alley, Neon Night Fair, Misty Highlands සහ Tactical Arena යන පරිච්ඡේද 4 හරහා මට්ටම් 20ක් සහ Endless Arcade ක්‍රමය',
        'පිස්තෝල, රිවෝල්වර, දුනු 2ක්, ෂොට්ගන්, SMG සහ 2.2x සූම් සහිත .50 ස්නයිපර් රයිෆලය ඇතුළු අගුළු හැරිය හැකි ආයුධ 8ක්',
        'සජීවී සුළං බලපෑම, ඊතල ගමන් පථ භෞතික විද්‍යාව සහ මන්දගාමී ස්නයිපර් ඉලක්ක පහසුකම',
        'Web Audio API ශබ්ද පද්ධතිය, ඉංග්‍රීසි / සිංහල භාෂා සහය සහ ජංගම ස්පර්ශ කම්පන (haptics)',
        'ශ්‍රී ලංකා ලකුණු පුවරුව, JSON Save Backup සහ WhatsApp/TikTok වෙත බෙදාගත හැකි PNG Score Card නිර්මාණය',
      ],
    },
  },
  {
    id: 'vana-rakshaka',
    visible: true,
    featured: true,
    accent: 'violet',
    icon: 'gamepad-2',
    coverImage: './assets/apps/vana-rakshaka.jpg',
    hudCode: 'THREE.JS // 3D WILDLIFE',
    statusBadges: ['Live', '3D Game', 'Sinhala Audio'],
    gameTags: {
      en: ['3D', 'Sinhala Audio', '4x4 Patrol', 'Mobile Friendly', 'Leaderboard'],
      si: ['3D ගේම්', 'සිංහල හඬ', '4x4 මුර සංචාරය', 'ජංගම හිතකාමී', 'ලකුණු පුවරුව'],
    },
    liveUrl: 'https://wdjanuradha.github.io/Vana_Rakshaka_Mission_Kavantissa/',
    repoUrl: 'https://github.com/wdjanuradha/Vana_Rakshaka_Mission_Kavantissa',
    techStack: ['Three.js', 'WebGL 3D', 'Sinhala Voiceover', 'Canvas Radar', 'ES6 Modules'],
    en: {
      title: 'Vana Rakshaka: Legacy of Kavantissa',
      tagline:
        'Mobile-first 3D Sri Lankan wildlife ranger patrol game with Sinhala voiceovers, 4x4 jeep driving, and a 5-act conservation rescue.',
      whatItDoes:
        'Step into the boots of a Sri Lankan wildlife officer in a Three.js 3D jungle sanctuary—patrol in your 4x4 ranger jeep with a retro cassette radio, stop illegal timber loggers and night poachers, and guide the vet team to rescue injured tusker Kavantissa.',
      whyIBuilt:
        'Created as an interactive 3D tribute to Sri Lankan wildlife conservation and the legendary tusker Kavantissa—bringing authentic Sinhala storytelling, Director’s Cut cutscenes, and 3D exploration right into mobile and desktop browsers.',
      howToPlay: [
        'Desktop: Use WASD to walk or drive the 4x4 Jeep, Mouse to aim & fire, E to interact or enter/exit the jeep, 1 / 2 / 3 to switch Flashlight, Pistol & Elephant-Cracker Gun, and CAM to toggle camera views.',
        'Mobile & Tablet: Use the on-screen virtual joystick and touch aim/action buttons, tap the circular Radar Minimap to expand or minimize, and choose High or Fast (Low) 3D graphics on launch.',
        'Tip: Tune into the 4x4 Jeep Retro Cassette Radio (📻) to play built-in jungle tracks or your own MP3 files while patrolling.',
      ],
      features: [
        '5 story-driven conservation missions with Director’s Cut cinematic letterbox cutscenes and 21 authentic Sinhala voiceover clips',
        'Drivable 4x4 Wildlife Ranger Jeep complete with working retro Cassette / MP3 / Online Radio player',
        'Interactive 3D Sri Lankan forest sanctuary featuring wildlife encounters, illegal loggers, night poachers, and vet rescue operations',
        'Decluttered tactical HUD with collapsible circular radar minimap, soft aim-assist lock, and Sri Lankan wildlife conservation lore toasts',
        'Live Top-20 leaderboard, switchable High/Low graphics modes, bilingual SI/EN UI, and shareable victory mission certificate',
      ],
    },
    si: {
      title: 'වනරක්ෂක: කාවන්තිස්ස උපහාර මෙහෙයුම',
      tagline:
        '4x4 ජීප් මුර සංචාර, සිංහල හඬකැවීම් සහ කාවන්තිස්ස ඇතා බේරාගැනීමේ මෙහෙයුම් 5ක් සහිත 3D ශ්‍රී ලංකා වනජීවී ක්‍රීඩාව.',
      whatItDoes:
        'වනජීවී නිලධාරියෙකු ලෙස Three.js ත්‍රිමාණ වනාන්තරය තුළ 4x4 ජීප් රථයෙන් මුර සංචාරය කරමින් හොර දැව ජාවාරම්කරුවන් හා රාත්‍රී දඩයක්කරුවන් අල්ලාගෙන, පශු වෛද්‍ය කණ්ඩායම සමඟ තුවාල ලැබූ කාවන්තිස්ස දළ ඇතා බේරාගන්නා 3D ක්‍රීඩාවකි.',
      whyIBuilt:
        'ශ්‍රී ලංකාවේ වනජීවී සංරක්ෂණයට සහ කාවන්තිස්ස ඇතාට උපහාරයක් ලෙස, සැබෑ සිංහල හඬකැවීම් සහ සිනමාත්මක දර්ශන සමඟ ජංගම දුරකථනයෙන්ම ක්‍රීඩා කළ හැකි 3D අත්දැකීමක් ලෙස මෙය නිර්මාණය කළෙමි.',
      howToPlay: [
        'පරිගණකය: WASD මගින් ඇවිදින්න සහ 4x4 ජීප් රථය පදවන්න, මවුසයෙන් ඉලක්ක කරන්න, E මගින් ජීප් රථයට නගින්න/බසින්න, 1 / 2 / 3 මගින් ටෝච්, පිස්තෝලය සහ අලි වෙඩි තුවක්කුව මාරු කරන්න.',
        'ජංගම දුරකථනය: තිරයේ ජොයිස්ටික් සහ ස්පර්ශ පාලන භාවිතා කරන්න, රේඩාර් සිතියම තට්ටු කර කුඩා හෝ විශාල කරගන්න, ග්‍රැෆික් තත්ත්වය (High/Low) තෝරන්න.',
        'ඉඟිය: ජීප් රථයේ 📻 කැසට් රේඩියෝව මගින් වනාන්තර සංගීතය හෝ ඔබගේම MP3 ගීත වාදනය කරමින් මුර සංචාරයේ යෙදිය හැක.',
      ],
      features: [
        'සිංහල හඬකැවීම් 21ක් සහ Director’s Cut සිනමාත්මක දර්ශන (cutscenes) සහිත සංරක්ෂණ මෙහෙයුම් 5ක්',
        'පැදවිය හැකි 4x4 වනජීවී ජීප් රථය සහ MP3/රේඩියෝ සහය දක්වන Retro Cassette වාදකය',
        'ශ්‍රී ලාංකික වන සතුන්, හොර දැව කපන්නන්, රාත්‍රී දඩයක්කරුවන් සහ පශු වෛද්‍ය ප්‍රතිකාර මෙහෙයුම් සහිත 3D වනාන්තරය',
        'සංයුක්ත රේඩාර් සිතියම, Aim-Assist ඉලක්ක පද්ධතිය සහ වනජීවී සංරක්ෂණ දැනුම සටහන්',
        'සජීවී Top-20 ලකුණු පුවරුව, සිංහල/ඉංග්‍රීසි භාෂා සහය සහ WhatsApp වෙත බෙදාගත හැකි ජයග්‍රාහී සහතිකපත්‍රය',
      ],
    },
  },
];
