export const BRAND_INFO = {
  name: 'JIYA COLLECTION',
  displayName: 'Jiya Collection',
  tagline: 'Be Elegant... Be You...',
  logoSrc: '/assets/aistudio/Jiya_Collection_Boutique_Emblem_de626940.png',
  location: 'Surat, Gujarat, India',
  phoneDisplay: '+91 9979098874',
  phoneHref: 'tel:+919979098874',
  email: 'jiyacollectionsurat@gmail.com',
  emailHref: 'mailto:jiyacollectionsurat@gmail.com',
  whatsappBase: 'https://wa.me/919979098874',
  instagramHandle: '@jiyacollectionsurat',
  instagramUrl: 'https://www.instagram.com/jiyacollectionsurat/',
  facebookHandle: '@jiyacollectionsrt',
  facebookUrl: 'https://www.facebook.com/jiyacollectionsrt/',
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  if (!customMessage) {
    return BRAND_INFO.whatsappBase;
  }
  return `${BRAND_INFO.whatsappBase}?text=${encodeURIComponent(customMessage)}`;
}

export function buildProductWhatsAppUrl(
  productName: string,
  selectedSize?: string
): string {
  const sizeSegment = selectedSize ? ` (Size: ${selectedSize})` : '';
  return buildWhatsAppUrl(
    `Hello Jiya Collection, I am interested in ${productName}${sizeSegment}. Please share the details.`
  );
}

export type CategoryFilterId =
  | 'all'
  | 'sarees'
  | 'dress-materials'
  | 'kurtis'
  | 'kurti-sets'
  | 'western-wear'
  | 'coord-sets'
  | 'festive-wear';

export type TextileMotifKey =
  | 'bandhani'
  | 'zari-festive'
  | 'party-shimmer'
  | 'cotton-block'
  | 'printed-chanderi'
  | 'cotton-kurti'
  | 'rayon-embroidered'
  | 'daily-linen'
  | 'floral-western'
  | 'kurti-dupatta-set'
  | 'atelier-coord'
  | 'atelier-kurti-set';

export interface CategoryItem {
  id: Exclude<CategoryFilterId, 'all'>;
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  motifKey: TextileMotifKey;
  craftNote: string;
}

export interface ProductItem {
  id: string;
  name: string;
  categoryId: Exclude<CategoryFilterId, 'all'>;
  categoryLabel: string;
  description: string;
  fabricNote: string;
  occasion: string;
  imageSrc?: string;
  imageAlt?: string;
  motifKey: TextileMotifKey;
  featuredPhoto?: boolean;
}

export interface NewArrivalItem {
  id: string;
  title: string;
  subtitle: string;
  categoryId: Exclude<CategoryFilterId, 'all'>;
  imageSrc?: string;
  imageAlt?: string;
  motifKey: TextileMotifKey;
}

export interface GalleryItem {
  id: string;
  label: string;
  caption: string;
  imageSrc?: string;
  imageAlt?: string;
  motifKey: TextileMotifKey;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_jiya_saree_1796815948333.jpg',
  alt: 'Indian woman draped in an exquisite deep plum and champagne gold Banarasi silk saree by Jiya Collection',
};

export const ABOUT_IMAGE = {
  src: '/src/assets/images/category_festive_wear_1796815949503.jpg',
  alt: 'Festive burgundy and champagne gold handloom ethnic ensemble from Jiya Collection Surat',
};

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'sarees',
    title: 'Sarees',
    description: 'Discover beautiful sarees for every occasion.',
    imageSrc: '/src/assets/images/category_designer_sarees_1796815948895.jpg',
    imageAlt: 'Burgundy and gold woven silk designer saree from Jiya Collection',
    motifKey: 'zari-festive',
    craftNote: 'Silk · Georgette · Printed Drapes',
  },
  {
    id: 'dress-materials',
    title: 'Dress Materials',
    description: 'Elegant fabrics and beautiful designs for your personal style.',
    imageSrc: '/src/assets/images/category_dress_materials_1796815949858.jpg',
    imageAlt: 'Unstitched deep plum and gold floral block print dress material with chiffon dupatta',
    motifKey: 'cotton-block',
    craftNote: 'Cotton · Chanderi · Unstitched Sets',
  },
  {
    id: 'kurtis',
    title: 'Designer Kurtis',
    description: 'Stylish everyday and designer kurtis.',
    imageSrc: '/src/assets/images/category_designer_kurtis_1796815948869.jpg',
    imageAlt: 'Ivory and deep plum embroidered Anarkali designer kurti with organza dupatta',
    motifKey: 'rayon-embroidered',
    craftNote: 'Cotton · Rayon · Anarkali Silhouettes',
  },
  {
    id: 'kurti-sets',
    title: 'Kurti Sets',
    description: 'Beautiful coordinated outfits for effortless elegance.',
    motifKey: 'atelier-kurti-set',
    craftNote: 'Kurti · Bottom · Matching Dupatta',
  },
  {
    id: 'western-wear',
    title: 'Western Wear',
    description: 'Trendy tops, dresses and contemporary fashion.',
    imageSrc: '/src/assets/images/category_western_coords_1796815949685.jpg',
    imageAlt: 'Contemporary tailored beige co-ord set layered over floral silk-blend top',
    motifKey: 'floral-western',
    craftNote: 'Floral Tops · Contemporary Separates',
  },
  {
    id: 'coord-sets',
    title: 'Co-ord Sets',
    description: 'Modern matching outfits for a fashionable look.',
    motifKey: 'atelier-coord',
    craftNote: 'Tailored Two-Piece Ensembles',
  },
  {
    id: 'festive-wear',
    title: 'Festive & Traditional Wear',
    description: 'Celebrate special occasions in style.',
    imageSrc: '/src/assets/images/category_festive_wear_1796815949503.jpg',
    imageAlt: 'Burgundy and gold embroidered festive Indian ethnic outfit',
    motifKey: 'zari-festive',
    craftNote: 'Celebration · Wedding · Heritage',
  },
];

export const FILTER_TABS: { id: CategoryFilterId; label: string }[] = [
  { id: 'all', label: 'All Collections' },
  { id: 'sarees', label: 'Sarees' },
  { id: 'dress-materials', label: 'Dress Materials' },
  { id: 'kurtis', label: 'Kurtis' },
  { id: 'kurti-sets', label: 'Kurti Sets' },
  { id: 'western-wear', label: 'Western Wear' },
  { id: 'coord-sets', label: 'Co-ord Sets' },
  { id: 'festive-wear', label: 'Festive Wear' },
];

export const PRODUCTS: ProductItem[] = [
  // SAREES
  {
    id: 'elegant-designer-saree',
    name: 'Elegant Designer Saree',
    categoryId: 'sarees',
    categoryLabel: 'Sarees',
    description:
      'Lustrous woven border saree crafted for graceful draping at receptions, family gatherings, and milestone evenings.',
    fabricNote: 'Silk-blend weave with antique gold zari border',
    occasion: 'Receptions & Celebrations',
    imageSrc: '/src/assets/images/category_designer_sarees_1796815948895.jpg',
    imageAlt: 'Elegant Designer Saree in rich burgundy and champagne gold silk',
    motifKey: 'zari-festive',
    featuredPhoto: true,
  },
  {
    id: 'traditional-printed-saree',
    name: 'Traditional Printed Saree',
    categoryId: 'sarees',
    categoryLabel: 'Sarees',
    description:
      'Lightweight everyday drape adorned with classic heritage prints and a neat woven pallu finish.',
    fabricNote: 'Soft breathable crepe & mul-silk feel',
    occasion: 'Daytime Events & Everyday Grace',
    motifKey: 'bandhani',
  },
  {
    id: 'festive-wear-saree',
    name: 'Festive Wear Saree',
    categoryId: 'sarees',
    categoryLabel: 'Sarees',
    description:
      'Rich jewel-toned festive saree illuminated with delicate gold motifs and traditional border detailing.',
    fabricNote: 'Rich festive weave with intricate zari border',
    occasion: 'Puja, Weddings & Festive Evenings',
    motifKey: 'zari-festive',
  },
  {
    id: 'party-wear-saree',
    name: 'Party Wear Saree',
    categoryId: 'sarees',
    categoryLabel: 'Sarees',
    description:
      'Fluid contemporary silhouette finished with subtle shimmer accents for effortless evening poise.',
    fabricNote: 'Flowing georgette with refined sequin border',
    occasion: 'Evening Parties & Cocktail Dinners',
    motifKey: 'party-shimmer',
  },

  // DRESS MATERIALS
  {
    id: 'designer-dress-material',
    name: 'Designer Dress Material',
    categoryId: 'dress-materials',
    categoryLabel: 'Dress Materials',
    description:
      'Unstitched three-piece ensemble pairing rich botanical block prints with a finely bordered dupatta.',
    fabricNote: 'Chanderi & cotton silk blend with zari accent',
    occasion: 'Custom Tailored Festive Suits',
    imageSrc: '/src/assets/images/category_dress_materials_1796815949858.jpg',
    imageAlt: 'Designer Dress Material in plum and champagne gold block prints',
    motifKey: 'cotton-block',
    featuredPhoto: true,
  },
  {
    id: 'premium-cotton-dress-material',
    name: 'Premium Cotton Dress Material',
    categoryId: 'dress-materials',
    categoryLabel: 'Dress Materials',
    description:
      'Breathable pure-feel cotton suit fabric designed for tailored comfort across warm Indian afternoons.',
    fabricNote: 'Soft combed cotton top, bottom & airy dupatta',
    occasion: 'Workwear & Daily Elegance',
    motifKey: 'cotton-kurti',
  },
  {
    id: 'printed-dress-material',
    name: 'Printed Dress Material',
    categoryId: 'dress-materials',
    categoryLabel: 'Dress Materials',
    description:
      'Artisanal floral and geometric printed unstitched set ready to stitch into your signature silhouette.',
    fabricNote: 'Printed cotton-viscose with coordinated dupatta',
    occasion: 'Casual Gatherings & Brunch',
    motifKey: 'printed-chanderi',
  },

  // KURTIS
  {
    id: 'anarkali-kurti',
    name: 'Anarkali Kurti',
    categoryId: 'kurtis',
    categoryLabel: 'Kurtis',
    description:
      'Flared floor-skimming Anarkali silhouette featuring fine yoke embroidery and graceful movement.',
    fabricNote: 'Embroidered silk-cotton bodice with flared skirt',
    occasion: 'Festive & Family Functions',
    imageSrc: '/src/assets/images/category_designer_kurtis_1796815948869.jpg',
    imageAlt: 'Ivory and deep plum embroidered Anarkali Kurti with sheer organza dupatta',
    motifKey: 'rayon-embroidered',
    featuredPhoto: true,
  },
  {
    id: 'cotton-printed-kurti',
    name: 'Cotton Printed Kurti',
    categoryId: 'kurtis',
    categoryLabel: 'Kurtis',
    description:
      'Crisp tailored cotton kurti adorned with timeless floral block motifs for effortless daily charm.',
    fabricNote: 'Breathable printed cotton with neat placket',
    occasion: 'Everyday & Office Wear',
    motifKey: 'cotton-block',
  },
  {
    id: 'rayon-designer-kurti',
    name: 'Rayon Designer Kurti',
    categoryId: 'kurtis',
    categoryLabel: 'Kurtis',
    description:
      'Soft-draping rayon kurti highlighted with delicate threadwork along the neckline and sleeves.',
    fabricNote: 'Fluid slub rayon with tonal embroidery',
    occasion: 'Day-to-Evening Versatility',
    motifKey: 'rayon-embroidered',
  },
  {
    id: 'daily-wear-kurti',
    name: 'Daily Wear Kurti',
    categoryId: 'kurtis',
    categoryLabel: 'Kurtis',
    description:
      'Minimalist straight-cut kurti crafted for all-day ease, clean tailoring, and understated polish.',
    fabricNote: 'Soft woven cotton-linen feel',
    occasion: 'Daily Comfort & Travel',
    motifKey: 'daily-linen',
  },

  // OTHER COLLECTIONS
  {
    id: 'womens-coord-sets',
    name: "Women's Co-ord Sets",
    categoryId: 'coord-sets',
    categoryLabel: 'Co-ord Sets',
    description:
      'Modern matched two-piece separates pairing relaxed tailoring with effortless contemporary poise.',
    fabricNote: 'Breathable linen-cotton & fluid crepe blends',
    occasion: 'Brunch, Travel & Modern Evenings',
    imageSrc: '/src/assets/images/category_western_coords_1796815949685.jpg',
    imageAlt: "Women's Co-ord Sets in warm beige tailored linen blend",
    motifKey: 'atelier-coord',
    featuredPhoto: true,
  },
  {
    id: 'floral-western-tops',
    name: 'Floral Western Tops',
    categoryId: 'western-wear',
    categoryLabel: 'Western Wear',
    description:
      'Breezy botanical-print tops with flattering sleeves and soft drape for refined casual styling.',
    fabricNote: 'Lightweight georgette & silky viscose',
    occasion: 'Casual Outings & Smart Workwear',
    motifKey: 'floral-western',
  },
  {
    id: 'designer-kurti-sets',
    name: 'Designer Kurti Sets',
    categoryId: 'kurti-sets',
    categoryLabel: 'Kurti Sets',
    description:
      'Complete coordinated kurti, palazzo or trouser, and dupatta ensemble styled for effortless grace.',
    fabricNote: 'Coordinated festive blend with scalloped border',
    occasion: 'Small Celebrations & Hosting',
    motifKey: 'kurti-dupatta-set',
  },
  {
    id: 'festive-ethnic-wear',
    name: 'Festive Ethnic Wear',
    categoryId: 'festive-wear',
    categoryLabel: 'Festive & Traditional Wear',
    description:
      'Statement celebration ensembles celebrating rich heritage embroidery, lustrous drapes, and regal tones.',
    fabricNote: 'Handloom-inspired weave & gold zari work',
    occasion: 'Weddings, Sangeet & Grand Festivals',
    imageSrc: '/src/assets/images/category_festive_wear_1796815949503.jpg',
    imageAlt: 'Festive Ethnic Wear in burgundy and champagne gold embroidery',
    motifKey: 'zari-festive',
    featuredPhoto: true,
  },
];

export const NEW_ARRIVALS: NewArrivalItem[] = [
  {
    id: 'na-sarees',
    title: 'Latest Saree Designs',
    subtitle: 'Woven zari borders & fluid festive drapes',
    categoryId: 'sarees',
    imageSrc: '/src/assets/images/category_designer_sarees_1796815948895.jpg',
    imageAlt: 'Latest Saree Designs in deep burgundy and gold',
    motifKey: 'zari-festive',
  },
  {
    id: 'na-kurtis',
    title: 'Trending Kurtis',
    subtitle: 'Embroidered yokes & breathable cotton cuts',
    categoryId: 'kurtis',
    imageSrc: '/src/assets/images/category_designer_kurtis_1796815948869.jpg',
    imageAlt: 'Trending Kurtis embroidered ivory and plum Anarkali',
    motifKey: 'rayon-embroidered',
  },
  {
    id: 'na-dress-materials',
    title: 'New Dress Materials',
    subtitle: 'Artisanal floral prints & soft dupattas',
    categoryId: 'dress-materials',
    imageSrc: '/src/assets/images/category_dress_materials_1796815949858.jpg',
    imageAlt: 'New Dress Materials unstitched plum and beige cotton silk',
    motifKey: 'cotton-block',
  },
  {
    id: 'na-kurti-sets',
    title: 'Designer Kurti Sets',
    subtitle: 'Three-piece coordinated elegance',
    categoryId: 'kurti-sets',
    motifKey: 'kurti-dupatta-set',
  },
  {
    id: 'na-western-tops',
    title: 'Western Tops',
    subtitle: 'Contemporary silhouettes & floral charm',
    categoryId: 'western-wear',
    motifKey: 'floral-western',
  },
  {
    id: 'na-coord-sets',
    title: 'Co-ord Sets',
    subtitle: 'Effortless matching two-piece styles',
    categoryId: 'coord-sets',
    imageSrc: '/src/assets/images/category_western_coords_1796815949685.jpg',
    imageAlt: 'Co-ord Sets in warm neutral tailored linen blend',
    motifKey: 'atelier-coord',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-sarees',
    label: 'Designer Sarees',
    caption: 'Timeless zari weaves in rich burgundy and champagne gold',
    imageSrc: '/src/assets/images/category_designer_sarees_1796815948895.jpg',
    imageAlt: 'Designer Sarees lookbook portrait',
    motifKey: 'zari-festive',
  },
  {
    id: 'gal-ethnic',
    label: 'Ethnic Wear',
    caption: 'Heritage Banarasi silk crafted for milestone moments',
    imageSrc: '/src/assets/images/hero_jiya_saree_1796815948333.jpg',
    imageAlt: 'Ethnic Wear Banarasi plum silk saree in heritage courtyard',
    motifKey: 'bandhani',
  },
  {
    id: 'gal-kurtis',
    label: 'Traditional Kurtis',
    caption: 'Intricate embroidery balanced with breezy organza drapes',
    imageSrc: '/src/assets/images/category_designer_kurtis_1796815948869.jpg',
    imageAlt: 'Traditional Kurtis ivory and plum Anarkali portrait',
    motifKey: 'rayon-embroidered',
  },
  {
    id: 'gal-festive',
    label: 'Festive Collections',
    caption: 'Celebratory silhouettes infused with warm golden detail',
    imageSrc: '/src/assets/images/category_festive_wear_1796815949503.jpg',
    imageAlt: 'Festive Collections burgundy embroidered outfit',
    motifKey: 'zari-festive',
  },
  {
    id: 'gal-materials',
    label: 'Dress Materials',
    caption: 'Curated Surat textiles ready for your personal tailoring',
    imageSrc: '/src/assets/images/category_dress_materials_1796815949858.jpg',
    imageAlt: 'Dress Materials unstitched floral cotton and zari sets',
    motifKey: 'cotton-block',
  },
  {
    id: 'gal-western',
    label: 'Western Wear',
    caption: 'Modern tailored co-ords and crisp botanical tops',
    imageSrc: '/src/assets/images/category_western_coords_1796815949685.jpg',
    imageAlt: 'Western Wear modern co-ord set editorial portrait',
    motifKey: 'floral-western',
  },
];

export type SizeGuideTabId = 'kurtis' | 'sarees' | 'dress-materials';
export type MeasurementUnit = 'in' | 'cm';
export type FitPreference = 'tailored' | 'relaxed';

export interface KurtiSizeRow {
  size: 'S' | 'M' | 'L' | 'XL' | 'XXL' | '3XL';
  bustIn: number;
  waistIn: number;
  hipIn: number;
  shoulderIn: number;
  lengthIn: number;
}

export const KURTI_SIZE_CHART: KurtiSizeRow[] = [
  { size: 'S', bustIn: 36, waistIn: 30, hipIn: 38, shoulderIn: 14, lengthIn: 44 },
  { size: 'M', bustIn: 38, waistIn: 32, hipIn: 40, shoulderIn: 14.5, lengthIn: 44 },
  { size: 'L', bustIn: 40, waistIn: 34, hipIn: 42, shoulderIn: 15, lengthIn: 45 },
  { size: 'XL', bustIn: 42, waistIn: 36, hipIn: 44, shoulderIn: 15.5, lengthIn: 45 },
  { size: 'XXL', bustIn: 44, waistIn: 38, hipIn: 46, shoulderIn: 16, lengthIn: 46 },
  { size: '3XL', bustIn: 46, waistIn: 40, hipIn: 48, shoulderIn: 16.5, lengthIn: 46 },
];

export interface DrapeSpecItem {
  id: string;
  label: string;
  metersText?: string;
  minIn: number;
  maxIn?: number;
  note: string;
}

export const SAREE_MEASUREMENTS: DrapeSpecItem[] = [
  {
    id: 'saree-length',
    label: 'Saree Length',
    metersText: '5.5 meters',
    minIn: 216.5,
    note: 'Standard full-length drape allowing comfortable pleats and graceful pallu fall.',
  },
  {
    id: 'saree-width',
    label: 'Saree Width (Height)',
    minIn: 44,
    maxIn: 45,
    note: 'Ideal vertical drop from waist to ankle; suits heights from 5\'0" to 5\'9" with heels.',
  },
  {
    id: 'blouse-piece',
    label: 'Unstitched Blouse Piece',
    metersText: '0.80 meters',
    minIn: 31.5,
    note: 'Included unstitched blouse fabric suitable for custom tailoring up to 46" bust.',
  },
];

export const DRESS_MATERIAL_MEASUREMENTS: DrapeSpecItem[] = [
  {
    id: 'top-fabric',
    label: 'Unstitched Top (Kurta) Cut',
    metersText: '2.25 – 2.50 meters',
    minIn: 88.5,
    maxIn: 98.5,
    note: 'Generous top cut supporting straight, A-line, or calf-length tailoring up to 3XL+.',
  },
  {
    id: 'bottom-fabric',
    label: 'Bottom (Salwar / Pant) Cut',
    metersText: '2.00 – 2.50 meters',
    minIn: 78.5,
    maxIn: 98.5,
    note: 'Suitable for straight trousers, churidar, or comfortable everyday salwar styling.',
  },
  {
    id: 'dupatta-cut',
    label: 'Dupatta Dimensions',
    metersText: '2.25 meters',
    minIn: 88.5,
    note: 'Full-length airy drape finished with coordinated borders or artisanal prints.',
  },
  {
    id: 'fabric-panna',
    label: 'Fabric Width (Panna)',
    minIn: 42,
    maxIn: 44,
    note: 'Standard boutique width ensuring balanced flare and clean sleeve tailoring.',
  },
];

export function getSizeGuideTabForCategory(
  categoryId: CategoryFilterId
): SizeGuideTabId {
  if (categoryId === 'sarees') return 'sarees';
  if (categoryId === 'dress-materials') return 'dress-materials';
  return 'kurtis';
}

export function formatInchMeasurement(
  inches: number,
  unit: MeasurementUnit
): string {
  if (unit === 'in') {
    return `${Number.isInteger(inches) ? inches : inches.toFixed(1)}"`;
  }
  const cm = Math.round(inches * 2.54);
  return `${cm} cm`;
}

export function formatRangeMeasurement(
  minIn: number,
  maxIn: number | undefined,
  unit: MeasurementUnit
): string {
  if (!maxIn) {
    return formatInchMeasurement(minIn, unit);
  }
  if (unit === 'in') {
    return `${minIn}–${maxIn}"`;
  }
  return `${Math.round(minIn * 2.54)}–${Math.round(maxIn * 2.54)} cm`;
}

