export type MainCategorySlug =
  | 'all'
  | 'resin-moulds'
  | 'diy-painting'
  | 'fruit-collection'
  | 'home-decor'
  | 'gifts'
  | 'craft-supplies';

export interface CategoryItem {
  id: string;
  slug: MainCategorySlug;
  name: string;
  shortDescription: string;
  route: string;
  image: string;
  imagePosition?: string;
  imageFit?: 'cover' | 'contain';
  accentColor: 'purple' | 'orange' | 'teal' | 'navy';
  itemCountLabel: string;
}

export interface SubcategoryOption {
  id: string;
  label: string;
  image?: string;
  imagePosition?: string;
  imageFit?: 'cover' | 'contain';
}

export const MAIN_CATEGORIES: CategoryItem[] = [
  {
    id: 'cat-diy-painting',
    slug: 'diy-painting',
    name: 'DIY Dino & Safari Trays',
    shortDescription: 'Paintable T-Rex, Triceratops, lion, and teddy bear plaster tray sets for kids and hobbyists.',
    route: '/diy-painting',
    image: '/assets/aistudio/07_approved_dinosaur_style_reference_b17d6667.png',
    imageFit: 'cover',
    accentColor: 'orange',
    itemCountLabel: '3 Paintable Sets',
  },
  {
    id: 'cat-home-decor',
    slug: 'home-decor',
    name: 'Guardian Angel & Décor',
    shortDescription: 'Serene winged angel vanity trays and sculptural tabletop centerpieces crafted in fine plaster.',
    route: '/home-decor',
    image: '/assets/aistudio/04_angel_figurine_369501ae.png',
    imageFit: 'cover',
    accentColor: 'navy',
    itemCountLabel: 'Sculptural Trays',
  },
  {
    id: 'cat-gifts',
    slug: 'gifts',
    name: 'Festive & Holiday Gifts',
    shortDescription: 'Christmas snowflake, gingerbread, snowman, Santa, and angel keepsake trays for thoughtful gifting.',
    route: '/gifts',
    image: '/assets/aistudio/01_christmas_figurine_set_8e02c071.png',
    imageFit: 'cover',
    accentColor: 'purple',
    itemCountLabel: 'Holiday & Custom Sets',
  },
  {
    id: 'cat-resin-moulds',
    slug: 'resin-moulds',
    name: 'Castings & Mould Series',
    shortDescription: 'Explore all crisp plaster tray casts—available unpainted, hand-painted, or as bulk studio packs.',
    route: '/resin-moulds',
    image: '/assets/aistudio/05_angel_cat_santa_alternate_a91d1d9d.png',
    imageFit: 'cover',
    accentColor: 'teal',
    itemCountLabel: '7 Studio Designs',
  },
];

export const RESIN_MOULD_SUBCATEGORIES: SubcategoryOption[] = [
  { id: 'all', label: 'All Cast Designs' },
  {
    id: 'dino-animal-trays',
    label: 'Dino & Safari Casts',
    image: '/assets/aistudio/07_approved_dinosaur_style_reference_b17d6667.png',
  },
  {
    id: 'angel-sculptures',
    label: 'Angel Vanity Casts',
    image: '/assets/aistudio/04_angel_figurine_369501ae.png',
  },
  {
    id: 'festival-gifts',
    label: 'Christmas Figurine Casts',
    image: '/assets/aistudio/01_christmas_figurine_set_8e02c071.png',
  },
  {
    id: 'handmade-gifts',
    label: 'Angel & Santa Keepsakes',
    image: '/assets/aistudio/05_angel_cat_santa_alternate_a91d1d9d.png',
  },
];

export const DIY_PAINTING_SUBCATEGORIES: SubcategoryOption[] = [
  { id: 'all', label: 'All DIY Painting' },
  {
    id: 'dino-animal-trays',
    label: 'Dino & Safari Trays',
    image: '/assets/aistudio/03_dinosaur_lion_teddy_set_92cf589d.png',
  },
  {
    id: 'festival-gifts',
    label: 'Christmas Paint Trays',
    image: '/assets/aistudio/01_christmas_figurine_set_8e02c071.png',
  },
  {
    id: 'angel-sculptures',
    label: 'Angel Décor Painting',
    image: '/assets/aistudio/04_angel_figurine_369501ae.png',
  },
];

export const HOME_DECOR_SUBCATEGORIES: SubcategoryOption[] = [
  { id: 'all', label: 'All Home Décor' },
  {
    id: 'angel-sculptures',
    label: 'Guardian Angel Trays',
    image: '/assets/aistudio/04_angel_figurine_369501ae.png',
  },
  {
    id: 'decorative-trays',
    label: 'Collector Keepsake Trays',
    image: '/assets/aistudio/02_angel_cat_santa_44a05da7.png',
  },
  {
    id: 'handmade-gifts',
    label: 'Festive Centerpieces',
    image: '/assets/aistudio/05_angel_cat_santa_alternate_a91d1d9d.png',
  },
];

export const GIFT_SUBCATEGORIES: SubcategoryOption[] = [
  { id: 'all', label: 'All Gifts' },
  {
    id: 'festival-gifts',
    label: 'Christmas Figurine Sets',
    image: '/assets/aistudio/01_christmas_figurine_set_8e02c071.png',
  },
  {
    id: 'handmade-gifts',
    label: 'Angel & Santa Keepsakes',
    image: '/assets/aistudio/05_angel_cat_santa_alternate_a91d1d9d.png',
  },
  {
    id: 'dino-animal-trays',
    label: 'Kids’ Party Return Trays',
    image: '/assets/aistudio/03_dinosaur_lion_teddy_set_92cf589d.png',
  },
];
