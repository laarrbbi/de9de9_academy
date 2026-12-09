// The nine categories of De9De9 (laarrbbi/de9de9,
// apps/api/seeders/data/catalogue-taxonomy.ts), in the shop's order and with
// its names: de9de9.dz's band and the store's both show them this way. Each
// has its 3D emoji (assets/category-emoji/<key>.webp) and scene
// (assets/category-scene/<key>.webp), de9de9.dz's own.
export const GROUPS = [
  { key: 'beaute', name: { fr: 'Beauté', ar: 'الجمال' } },
  { key: 'electronique', name: { fr: 'Electronique', ar: 'إلكترونيات' } },
  { key: 'sante', name: { fr: 'Santé', ar: 'الصحة' } },
  { key: 'cours-particuliers', name: { fr: 'Cours particuliers', ar: 'دروس خصوصية' } },
  { key: 'sport', name: { fr: 'Sport', ar: 'رياضة' } },
  { key: 'evenement', name: { fr: 'Évènement', ar: 'مناسبات' } },
  { key: 'maintenance-domestique', name: { fr: 'Maintenance domestique', ar: 'صيانة منزلية' } },
  { key: 'travaux', name: { fr: 'Travaux', ar: 'أشغال' } },
  { key: 'auto-vehicule', name: { fr: 'Auto / Véhicule', ar: 'السيارات' } },
];

// A track is a short course on one store shelf, in one of the categories
// (`group`). Its lessons live in content/lessons/<locale>/<track id>/, one
// Markdown file per lesson and language. To add a track: add it here, copy
// its emoji into www/assets/, and write its lessons in both languages.
// `shelf` is the store shelf that sells the track's tools, or null when no
// shelf does (no button is shown).
//
// `emoji` is de9de9.dz's own 3D art, as the store ships it (laarrbbi/de9de9,
// apps/storefront/src/assets/): the sub-category emoji of the same trade
// (subcategory-emoji/<emoji>.webp), or the group's (category-emoji/<group>)
// when de9de9.dz has none, never a picture of something else.
// In category order, so the app lists them as it lists the categories.
export const TRACKS = [
  {
    id: 'coiffure',
    name: { fr: 'Coiffure', ar: 'تصفيف الشعر' },
    tagline: {
      fr: 'Sécher, lisser et boucler ses cheveux à la maison sans les abîmer.',
      ar: 'جفّف شعرك وملّسه وموّجه في البيت دون أن تتلفه.',
    },
    group: 'beaute',
    shelf: 'beaute-coiffure',
    emoji: 'subcategory-emoji/beaute-coiffure',
  },
  {
    id: 'reseau',
    name: { fr: 'Wi-Fi et réseau', ar: 'الواي فاي والشبكة' },
    tagline: {
      fr: 'Un Wi-Fi rapide dans toute la maison, et protégé.',
      ar: 'واي فاي سريع في كل البيت، ومحمي.',
    },
    group: 'electronique',
    shelf: 'electronique-reseau',
    emoji: 'subcategory-emoji/electronique-reseau',
  },
  {
    id: 'suivi-sante',
    name: { fr: 'Suivi santé à la maison', ar: 'المتابعة الصحية في البيت' },
    tagline: {
      fr: 'Bien mesurer sa tension, son oxygène et sa température, et savoir quand consulter.',
      ar: 'قِس ضغطك وأكسجينك وحرارتك كما ينبغي، واعرف متى تستشير الطبيب.',
    },
    group: 'sante',
    shelf: 'sante-suivi-sante-maison',
    emoji: 'subcategory-emoji/sante-suivi-sante-maison',
  },
  {
    id: 'musique',
    name: { fr: 'Musique', ar: 'الموسيقى' },
    tagline: {
      fr: 'Accorder son instrument, garder le tempo et jouer ses premiers rythmes.',
      ar: 'اضبط آلتك، وحافظ على الإيقاع، واعزف أولى إيقاعاتك.',
    },
    group: 'cours-particuliers',
    shelf: 'cours-particuliers-musique',
    emoji: 'subcategory-emoji/cours-particuliers-musique',
  },
  {
    id: 'fitness',
    name: { fr: 'Fitness à la maison', ar: 'اللياقة في البيت' },
    tagline: {
      fr: 'S’entraîner chez soi avec les bons gestes, sans se blesser.',
      ar: 'تدرّب في بيتك بالحركات الصحيحة، دون أن تُصاب.',
    },
    group: 'sport',
    shelf: 'sport-fitness-maison',
    emoji: 'subcategory-emoji/sport-fitness-maison',
  },
  {
    id: 'magie',
    name: { fr: 'Magie de cartes', ar: 'خدع الورق' },
    tagline: {
      fr: 'Trois tours pour débuter et les règles d’or des magiciens pour bluffer votre public.',
      ar: 'ثلاث خدع للمبتدئين والقواعد الذهبية للسحرة لإبهار جمهورك.',
    },
    group: 'evenement',
    // No shelf yet: the store sells no playing cards. Musique et spectacle
    // (evenement-musique-spectacle) only has speakers, lights and microphones.
    shelf: null,
    // de9de9.dz has no card-magic service: the group's party popper.
    emoji: 'category-emoji/evenement',
  },
  {
    id: 'photo-video',
    name: { fr: 'Photo et vidéo au téléphone', ar: 'التصوير والفيديو بالهاتف' },
    tagline: {
      fr: 'Des photos et vidéos nettes, bien éclairées et au bon son, avec son téléphone.',
      ar: 'صور وفيديوهات واضحة، بإضاءة جيدة وصوت نقي، بهاتفك.',
    },
    group: 'evenement',
    shelf: 'evenement-photo-video',
    emoji: 'subcategory-emoji/evenement-photo-video',
  },
  {
    id: 'menage',
    name: { fr: 'Ménage', ar: 'تنظيف المنزل' },
    tagline: {
      fr: 'Nettoyer mieux et plus vite, sans mélanges dangereux.',
      ar: 'نظّف أفضل وأسرع، دون خلطات خطيرة.',
    },
    group: 'maintenance-domestique',
    shelf: 'maintenance-domestique-menage',
    emoji: 'subcategory-emoji/maintenance-domestique-menage',
  },
  {
    id: 'plomberie',
    name: { fr: 'Plomberie', ar: 'السباكة' },
    tagline: {
      fr: 'Déboucher, réparer une fuite, couper l’eau : les gestes qui évitent le dégât des eaux.',
      ar: 'تسريح الانسداد وإصلاح التسرب وقطع الماء: حركات بسيطة تجنبك الأضرار.',
    },
    group: 'travaux',
    shelf: 'travaux-plomberie',
    emoji: 'subcategory-emoji/travaux-plomberie',
  },
  {
    id: 'electricite',
    name: { fr: 'Électricité', ar: 'الكهرباء' },
    tagline: {
      fr: 'Comprendre son tableau, mesurer sans risque et changer une prise en sécurité.',
      ar: 'افهم لوحتك الكهربائية، وقِس دون خطر، وغيّر مقبسًا بأمان.',
    },
    group: 'travaux',
    shelf: 'travaux-electricite',
    emoji: 'subcategory-emoji/travaux-electricite',
  },
  {
    id: 'climatisation',
    name: { fr: 'Climatisation', ar: 'التكييف' },
    tagline: {
      fr: 'Comment marche un climatiseur, l’entretien que vous pouvez faire et quand appeler un technicien.',
      ar: 'كيف يعمل المكيف، والصيانة التي يمكنك القيام بها، ومتى تتصل بتقني.',
    },
    group: 'travaux',
    shelf: 'travaux-climatisation',
    emoji: 'subcategory-emoji/travaux-climatisation',
  },
  {
    id: 'peinture',
    name: { fr: 'Peinture', ar: 'الدهان' },
    tagline: {
      fr: 'Préparer, protéger et peindre un mur proprement, comme un pro.',
      ar: 'حضّر الجدار واحمِ المكان وادهن بنظافة، كالمحترفين.',
    },
    group: 'travaux',
    shelf: 'travaux-peinture',
    emoji: 'subcategory-emoji/travaux-peinture',
  },
  {
    id: 'securite-incendie',
    name: { fr: 'Sécurité incendie', ar: 'السلامة من الحرائق' },
    tagline: {
      fr: 'Détecter un feu ou le monoxyde de carbone à temps, et réagir sans se mettre en danger.',
      ar: 'اكتشف الحريق أو أحادي أكسيد الكربون في الوقت المناسب، وتصرّف دون أن تعرّض نفسك للخطر.',
    },
    group: 'travaux',
    shelf: 'travaux-anti-incendie',
    // de9de9.dz has no fire-safety service: the group's emoji (the store's rule).
    emoji: 'category-emoji/travaux',
  },
  {
    id: 'entretien-auto',
    name: { fr: 'Entretien de la voiture', ar: 'صيانة السيارة' },
    tagline: {
      fr: 'Les gestes simples qui évitent la panne : pneus, batterie et voyants.',
      ar: 'الحركات البسيطة التي تجنّبك العطل: الإطارات والبطارية والأضواء التحذيرية.',
    },
    group: 'auto-vehicule',
    shelf: 'auto-vehicule-mecanicien-diagnostic-auto',
    emoji: 'subcategory-emoji/auto-vehicule-mecanicien-diagnostic-auto',
  },
];

export const LOCALES = ['fr', 'ar'];

// Picture paths, relative to www/.
export const trackEmoji = (track) => `assets/${track.emoji}.webp`;
export const groupEmoji = (key) => `assets/category-emoji/${key}.webp`;
export const groupScene = (key) => `assets/category-scene/${key}.webp`;
