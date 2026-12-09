import { STORE_URL } from './config.js';

// Store shelves (De9De9 category pages) that lessons link to: every level-2
// category of the shop, in the importer's order.
//
// The slugs are the ones the store's catalogue importer generates
// (laarrbbi/de9de9, apps/api/seeders/catalogue-import.ts): a level-2 shelf is
// `<group slug>-<sub-category slug>` in each language, and the Arabic store
// only resolves the Arabic slug. If the store renames a shelf it keeps a
// redirect, but update the slug here too.
export const SHELVES = {
  'beaute-coiffure': {
    slug: { fr: 'beaute-coiffure', ar: 'الجمال-تصفيف-الشعر' },
    name: { fr: 'Coiffure', ar: 'تصفيف الشعر' },
  },
  'beaute-maquillage': {
    slug: { fr: 'beaute-maquillage', ar: 'الجمال-مكياج' },
    name: { fr: 'Maquillage', ar: 'مكياج' },
  },
  'beaute-manucure-pedicure': {
    slug: { fr: 'beaute-manucure-pedicure', ar: 'الجمال-العناية-بالأظافر' },
    name: { fr: 'Manucure/Pédicure', ar: 'العناية بالأظافر' },
  },
  'beaute-epilation': {
    slug: { fr: 'beaute-epilation', ar: 'الجمال-إزالة-الشعر' },
    name: { fr: 'Épilation', ar: 'إزالة الشعر' },
  },
  'beaute-cils-sourcils': {
    slug: { fr: 'beaute-cils-sourcils', ar: 'الجمال-الرموش-والحواجب' },
    name: { fr: 'Cils/Sourcils', ar: 'الرموش والحواجب' },
  },
  'beaute-soins-visage': {
    slug: { fr: 'beaute-soins-visage', ar: 'الجمال-العناية-بالوجه' },
    name: { fr: 'Soins visage', ar: 'العناية بالوجه' },
  },
  'cours-particuliers-scolaire': {
    slug: { fr: 'cours-particuliers-scolaire', ar: 'دروس-خصوصية-مدرسي' },
    name: { fr: 'Scolaire', ar: 'مدرسي' },
  },
  'cours-particuliers-universitaire': {
    slug: { fr: 'cours-particuliers-universitaire', ar: 'دروس-خصوصية-جامعي' },
    name: { fr: 'Universitaire', ar: 'جامعي' },
  },
  'cours-particuliers-musique': {
    slug: { fr: 'cours-particuliers-musique', ar: 'دروس-خصوصية-موسيقى' },
    name: { fr: 'Musique', ar: 'موسيقى' },
  },
  'cours-particuliers-langues': {
    slug: { fr: 'cours-particuliers-langues', ar: 'دروس-خصوصية-لغات' },
    name: { fr: 'Langues', ar: 'لغات' },
  },
  'cours-particuliers-education-islamique': {
    slug: { fr: 'cours-particuliers-education-islamique', ar: 'دروس-خصوصية-تربية-إسلامية' },
    name: { fr: 'Éducation islamique', ar: 'تربية إسلامية' },
  },
  'evenement-photo-video': {
    slug: { fr: 'evenement-photo-video', ar: 'مناسبات-تصوير-وفيديو' },
    name: { fr: 'Photo/Vidéo', ar: 'تصوير وفيديو' },
  },
  'evenement-traiteur-gateaux': {
    slug: { fr: 'evenement-traiteur-gateaux', ar: 'مناسبات-ضيافة-وحلويات' },
    name: { fr: 'Traiteur/Gâteaux', ar: 'ضيافة وحلويات' },
  },
  'evenement-decoration': {
    slug: { fr: 'evenement-decoration', ar: 'مناسبات-ديكور-المناسبات' },
    name: { fr: 'Décoration', ar: 'ديكور المناسبات' },
  },
  'evenement-musique-spectacle': {
    slug: { fr: 'evenement-musique-spectacle', ar: 'مناسبات-موسيقى-وعروض' },
    name: { fr: 'Musique/Spectacle', ar: 'موسيقى وعروض' },
  },
  'evenement-cadeaux-jouets': {
    slug: { fr: 'evenement-cadeaux-jouets', ar: 'مناسبات-هدايا-وألعاب' },
    name: { fr: 'Cadeaux / Jouets', ar: 'هدايا وألعاب' },
  },
  'maintenance-domestique-menage': {
    slug: { fr: 'maintenance-domestique-menage', ar: 'صيانة-منزلية-تنظيف-المنزل' },
    name: { fr: 'Ménage', ar: 'تنظيف المنزل' },
  },
  'maintenance-domestique-cuisine': {
    slug: { fr: 'maintenance-domestique-cuisine', ar: 'صيانة-منزلية-مطبخ' },
    name: { fr: 'Cuisine', ar: 'مطبخ' },
  },
  'maintenance-domestique-piscine': {
    slug: { fr: 'maintenance-domestique-piscine', ar: 'صيانة-منزلية-مسبح' },
    name: { fr: 'Piscine', ar: 'مسبح' },
  },
  'maintenance-domestique-jardin': {
    slug: { fr: 'maintenance-domestique-jardin', ar: 'صيانة-منزلية-حديقة' },
    name: { fr: 'Jardin', ar: 'حديقة' },
  },
  'travaux-outillage-general': {
    slug: { fr: 'travaux-outillage-general', ar: 'أشغال-عدد-عامة' },
    name: { fr: 'Outillage général', ar: 'عدد عامة' },
  },
  'travaux-plomberie': {
    slug: { fr: 'travaux-plomberie', ar: 'أشغال-سباكة' },
    name: { fr: 'Plomberie', ar: 'سباكة' },
  },
  'travaux-peinture': {
    slug: { fr: 'travaux-peinture', ar: 'أشغال-دهان' },
    name: { fr: 'Peinture', ar: 'دهان' },
  },
  'travaux-electricite': {
    slug: { fr: 'travaux-electricite', ar: 'أشغال-كهرباء' },
    name: { fr: 'Électricité', ar: 'كهرباء' },
  },
  'travaux-serrurerie': {
    slug: { fr: 'travaux-serrurerie', ar: 'أشغال-أقفال-وحدادة' },
    name: { fr: 'Serrurerie', ar: 'أقفال وحدادة' },
  },
  'travaux-climatisation': {
    slug: { fr: 'travaux-climatisation', ar: 'أشغال-تكييف' },
    name: { fr: 'Climatisation', ar: 'تكييف' },
  },
  'travaux-menuiserie-montage': {
    slug: { fr: 'travaux-menuiserie-montage', ar: 'أشغال-نجارة-وتركيب' },
    name: { fr: 'Menuiserie/Montage', ar: 'نجارة وتركيب' },
  },
  'electronique-reseau': {
    slug: { fr: 'electronique-reseau', ar: 'إلكترونيات-شبكات' },
    name: { fr: 'Réseau', ar: 'شبكات' },
  },
  'electronique-informatique': {
    slug: { fr: 'electronique-informatique', ar: 'إلكترونيات-إعلام-آلي' },
    name: { fr: 'Informatique', ar: 'إعلام آلي' },
  },
  'electronique-tv-satellite': {
    slug: { fr: 'electronique-tv-satellite', ar: 'إلكترونيات-تلفزيون-وستالايت' },
    name: { fr: 'TV/Satellite', ar: 'تلفزيون وستالايت' },
  },
  'electronique-securite': {
    slug: { fr: 'electronique-securite', ar: 'إلكترونيات-أمن-ومراقبة' },
    name: { fr: 'Sécurité', ar: 'أمن ومراقبة' },
  },
  'electronique-domotique': {
    slug: { fr: 'electronique-domotique', ar: 'إلكترونيات-منزل-ذكي' },
    name: { fr: 'Domotique', ar: 'منزل ذكي' },
  },
  'electronique-telephonie': {
    slug: { fr: 'electronique-telephonie', ar: 'إلكترونيات-هواتف' },
    name: { fr: 'Téléphonie', ar: 'هواتف' },
  },
  'sante-kine-recuperation': {
    slug: { fr: 'sante-kine-recuperation', ar: 'الصحة-علاج-طبيعي-واستشفاء' },
    name: { fr: 'Kiné/Récupération', ar: 'علاج طبيعي واستشفاء' },
  },
  'sante-massage': {
    slug: { fr: 'sante-massage', ar: 'الصحة-تدليك' },
    name: { fr: 'Massage', ar: 'تدليك' },
  },
  'sante-suivi-sante-maison': {
    slug: { fr: 'sante-suivi-sante-maison', ar: 'الصحة-متابعة-صحية-منزلية' },
    name: { fr: 'Suivi santé maison', ar: 'متابعة صحية منزلية' },
  },
  'sante-confort-mobilite': {
    slug: { fr: 'sante-confort-mobilite', ar: 'الصحة-راحة-وتنقل' },
    name: { fr: 'Confort / Mobilité', ar: 'راحة وتنقل' },
  },
  'sport-fitness-maison': {
    slug: { fr: 'sport-fitness-maison', ar: 'رياضة-لياقة-منزلية' },
    name: { fr: 'Fitness maison', ar: 'لياقة منزلية' },
  },
  'sport-nutrition-suivi': {
    slug: { fr: 'sport-nutrition-suivi', ar: 'رياضة-تغذية-ومتابعة' },
    name: { fr: 'Nutrition / Suivi', ar: 'تغذية ومتابعة' },
  },
  'sport-accessoires': {
    slug: { fr: 'sport-accessoires', ar: 'رياضة-إكسسوارات-رياضية' },
    name: { fr: 'Accessoires', ar: 'إكسسوارات رياضية' },
  },
  'maintenance-domestique-couturier': {
    slug: { fr: 'maintenance-domestique-couturier', ar: 'صيانة-منزلية-خياطة' },
    name: { fr: 'Couturier', ar: 'خياطة' },
  },
  'maintenance-domestique-pressing-blanchisserie': {
    slug: { fr: 'maintenance-domestique-pressing-blanchisserie', ar: 'صيانة-منزلية-كي-وتنظيف-الملابس' },
    name: { fr: 'Pressing / Blanchisserie', ar: 'كي وتنظيف الملابس' },
  },
  'sante-veterinaire-animaux': {
    slug: { fr: 'sante-veterinaire-animaux', ar: 'الصحة-بيطرة-وحيوانات-أليفة' },
    name: { fr: 'Vétérinaire / Animaux', ar: 'بيطرة وحيوانات أليفة' },
  },
  'travaux-panneaux-solaires': {
    slug: { fr: 'travaux-panneaux-solaires', ar: 'أشغال-ألواح-شمسية' },
    name: { fr: 'Panneaux solaires', ar: 'ألواح شمسية' },
  },
  'maintenance-domestique-demenagement': {
    slug: { fr: 'maintenance-domestique-demenagement', ar: 'صيانة-منزلية-نقل-الأثاث' },
    name: { fr: 'Déménagement', ar: 'نقل الأثاث' },
  },
  'auto-vehicule-chauffeur-voiture': {
    slug: { fr: 'auto-vehicule-chauffeur-voiture', ar: 'السيارات-سائق-وسيارة' },
    name: { fr: 'Chauffeur / Voiture', ar: 'سائق وسيارة' },
  },
  'auto-vehicule-mecanicien-diagnostic-auto': {
    slug: { fr: 'auto-vehicule-mecanicien-diagnostic-auto', ar: 'السيارات-ميكانيك-وتشخيص' },
    name: { fr: 'Mécanicien / Diagnostic auto', ar: 'ميكانيك وتشخيص' },
  },
  'auto-vehicule-lavage-auto': {
    slug: { fr: 'auto-vehicule-lavage-auto', ar: 'السيارات-غسيل-السيارات' },
    name: { fr: 'Lavage auto', ar: 'غسيل السيارات' },
  },
  'maintenance-domestique-debbah-aid': {
    slug: { fr: 'maintenance-domestique-debbah-aid', ar: 'صيانة-منزلية-الدباح-العيد' },
    name: { fr: 'Debbah (Aïd)', ar: 'الدباح (العيد)' },
  },
  'travaux-groupe-electrogene-chantier': {
    slug: { fr: 'travaux-groupe-electrogene-chantier', ar: 'أشغال-مولدات-وورشات' },
    name: { fr: 'Groupe électrogène / Chantier', ar: 'مولدات وورشات' },
  },
  'maintenance-domestique-exterminateur': {
    slug: { fr: 'maintenance-domestique-exterminateur', ar: 'صيانة-منزلية-مكافحة-الحشرات-والقوارض' },
    name: { fr: 'Exterminateur', ar: 'مكافحة الحشرات والقوارض' },
  },
  'travaux-anti-incendie': {
    slug: { fr: 'travaux-anti-incendie', ar: 'أشغال-مكافحة-الحرائق' },
    name: { fr: 'Anti-incendie', ar: 'مكافحة الحرائق' },
  },
  'sante-handicap-accessibilite': {
    slug: { fr: 'sante-handicap-accessibilite', ar: 'الصحة-إعاقة-وإمكانية-الوصول' },
    name: { fr: 'Handicap / Accessibilité', ar: 'إعاقة وإمكانية الوصول' },
  },
  'maintenance-domestique-decorateur-interieur': {
    slug: { fr: 'maintenance-domestique-decorateur-interieur', ar: 'صيانة-منزلية-ديكور-داخلي' },
    name: { fr: 'Décorateur d\'intérieur', ar: 'ديكور داخلي' },
  },
};

// Link to a store shelf, tagged so the store can tell Academy traffic apart:
// `medium` says where the link was ('lesson' tool list or 'track' screen).
export function shelfUrl(shelf, locale, campaign, medium = 'lesson') {
  const slug = encodeURIComponent(SHELVES[shelf].slug[locale]);
  const query = new URLSearchParams({ utm_source: 'academy-app', utm_medium: medium, utm_campaign: campaign });
  return `${STORE_URL}/${locale}/c/${slug}?${query}`;
}

export function storeUrl(locale, medium) {
  return `${STORE_URL}/${locale}?${new URLSearchParams({ utm_source: 'academy-app', utm_medium: medium })}`;
}
