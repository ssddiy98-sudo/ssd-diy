import type { MainCategorySlug } from './categories';

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: Exclude<MainCategorySlug, 'all'>;
  categoryLabel: string;
  subcategory: string;
  image: string;
  imagePosition?: string;
  imageScale?: number;
  fit?: 'cover' | 'contain';
  isBeforeAfter?: boolean;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  availability: 'In Stock' | 'Made to Order' | 'Out of Stock';
  badge?: 'Bestseller' | 'New' | 'Custom';
  description: string;
  material: string;
  dimensions: string;
  customizable?: boolean;
  popularRank: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'prod-dino-studio-ref',
    name: 'Jurassic T-Rex & Triceratops DIY Tray Set',
    slug: 'jurassic-trex-triceratops-diy-tray-set',
    category: 'diy-painting',
    categoryLabel: 'DIY Painting',
    subcategory: 'dino-animal-trays',
    image: '/assets/aistudio/07_approved_dinosaur_style_reference_b17d6667.png',
    fit: 'cover',
    isBeforeAfter: true,
    price: 349,
    originalPrice: 449,
    rating: 5.0,
    reviewCount: 194,
    availability: 'In Stock',
    badge: 'Bestseller',
    description:
      'Our flagship studio-finished T-Rex and Triceratops casting set on a beveled oval display tray. Arrives in crisp unpainted matte white plaster ready for acrylic, gouache, or pastel painting—shown alongside our hand-painted forest green and teal studio finish.',
    material: 'High-density smooth matte casting plaster (unpainted white cast)',
    dimensions: '21 cm oval tray + 2 chunky dinosaur figurines',
    customizable: true,
    popularRank: 1,
  },
  {
    id: 'prod-christmas-figurine-tray',
    name: 'Festive Christmas 4-Figurine Display Tray',
    slug: 'festive-christmas-4-figurine-display-tray',
    category: 'gifts',
    categoryLabel: 'Gifts',
    subcategory: 'festival-gifts',
    image: '/assets/aistudio/01_christmas_figurine_set_8e02c071.png',
    fit: 'cover',
    isBeforeAfter: true,
    price: 449,
    originalPrice: 569,
    rating: 4.9,
    reviewCount: 158,
    availability: 'In Stock',
    badge: 'Bestseller',
    description:
      'Holiday keepsake centerpiece featuring a sculpted snowflake, smiling gingerbread man, festive snowman, and Jolly Santa resting on a matching oval tray. Paint it together as a cozy holiday craft or display it in minimalist snow-white plaster.',
    material: 'Fine architectural white casting plaster',
    dimensions: '23 cm oval tray + 4 holiday sculptures',
    customizable: true,
    popularRank: 2,
  },
  {
    id: 'prod-safari-trio-tray',
    name: 'Dino, Lion & Teddy Safari DIY Tray Set',
    slug: 'dino-lion-teddy-safari-diy-tray-set',
    category: 'diy-painting',
    categoryLabel: 'DIY Painting',
    subcategory: 'dino-animal-trays',
    image: '/assets/aistudio/03_dinosaur_lion_teddy_set_92cf589d.png',
    fit: 'cover',
    isBeforeAfter: true,
    price: 379,
    originalPrice: 479,
    rating: 4.9,
    reviewCount: 142,
    availability: 'In Stock',
    badge: 'New',
    description:
      'Playful kids’ art trio uniting a friendly spiked dinosaur, golden-mane lion, and sweater teddy bear on an oval keepsake tray. Smooth sanded edges make brushwork effortless for birthday party stations, craft workshops, and return gifts.',
    material: 'Kid-safe smooth gypsum casting plaster',
    dimensions: '22 cm oval tray + 3 animal figurines',
    customizable: true,
    popularRank: 3,
  },
  {
    id: 'prod-guardian-angel-tray',
    name: 'Praying Guardian Angel & Oval Vanity Tray',
    slug: 'praying-guardian-angel-oval-vanity-tray',
    category: 'home-decor',
    categoryLabel: 'Home Décor',
    subcategory: 'angel-sculptures',
    image: '/assets/aistudio/04_angel_figurine_369501ae.png',
    fit: 'cover',
    isBeforeAfter: true,
    price: 429,
    originalPrice: 549,
    rating: 4.9,
    reviewCount: 176,
    availability: 'In Stock',
    badge: 'Bestseller',
    description:
      'Intricately feathered guardian angel sculpture paired with a smooth rimmed vanity tray for rings, tealights, or bedside serenity. Style pure alabaster white or hand-paint in soft sky blue and warm gold accents as shown.',
    material: 'High-detail sculptural ivory plaster',
    dimensions: '17 cm winged angel + 21 cm oval vanity tray',
    customizable: true,
    popularRank: 4,
  },
  {
    id: 'prod-angel-kitty-santa-tray',
    name: 'Guardian Angel, Floral Kitty & Santa Keepsake Tray',
    slug: 'guardian-angel-floral-kitty-santa-keepsake-tray',
    category: 'gifts',
    categoryLabel: 'Gifts',
    subcategory: 'handmade-gifts',
    image: '/assets/aistudio/05_angel_cat_santa_alternate_a91d1d9d.png',
    fit: 'cover',
    isBeforeAfter: true,
    price: 499,
    originalPrice: 629,
    rating: 4.9,
    reviewCount: 129,
    availability: 'In Stock',
    badge: 'Custom',
    description:
      'Celebratory three-figure gift arrangement uniting our praying guardian angel, blossom-ear kitty, and classic Santa Claus on an elongated display tray. Ideal for festive gifting, housewarmings, or family painting evenings.',
    material: 'Fine sculptural casting plaster',
    dimensions: '24 cm oval tray + 3 detailed figurines',
    customizable: true,
    popularRank: 5,
  },
  {
    id: 'prod-dino-duo-explorer',
    name: 'T-Rex & Triceratops Explorer DIY Tray',
    slug: 'trex-triceratops-explorer-diy-tray',
    category: 'diy-painting',
    categoryLabel: 'DIY Painting',
    subcategory: 'dino-animal-trays',
    image: '/assets/aistudio/06_dinosaur_duo_9049a6cd.png',
    fit: 'cover',
    isBeforeAfter: true,
    price: 299,
    originalPrice: 389,
    rating: 4.8,
    reviewCount: 114,
    availability: 'In Stock',
    description:
      'Classic side-profile T-Rex and horned Triceratops pair perched on a smooth tabletop tray. Crisp ridge details hold acrylic and tempera paints cleanly—popular for school craft days and dinosaur-themed birthday return gifts.',
    material: 'Smooth matte white casting plaster',
    dimensions: '20 cm oval tray + 2 explorer dinosaurs',
    customizable: true,
    popularRank: 6,
  },
  {
    id: 'prod-holiday-trio-collector',
    name: 'Angel, Blossom Kitty & Santa Collector Tray',
    slug: 'angel-blossom-kitty-santa-collector-tray',
    category: 'home-decor',
    categoryLabel: 'Home Décor',
    subcategory: 'decorative-trays',
    image: '/assets/aistudio/02_angel_cat_santa_44a05da7.png',
    fit: 'cover',
    isBeforeAfter: true,
    price: 519,
    originalPrice: 649,
    rating: 4.9,
    reviewCount: 103,
    availability: 'In Stock',
    badge: 'New',
    description:
      'Collector edition of our beloved angel, floral kitty, and Santa mantel trio crafted with crisp relief detailing on an oval plinth tray. Available unpainted for your personal palette or custom hand-painted to order via WhatsApp.',
    material: 'Hand-sanded studio casting plaster',
    dimensions: '24 cm plinth tray + 3 collector sculptures',
    customizable: true,
    popularRank: 7,
  },
];
