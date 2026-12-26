export interface NavDropdownItem {
  label: string;
  to: string;
  description?: string;
}

export interface NavItem {
  label: string;
  to: string;
  dropdown?: NavDropdownItem[];
}

export const NAVIGATION_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  {
    label: 'Shop',
    to: '/shop',
    dropdown: [
      { label: 'All Sets', to: '/shop', description: 'Browse every DIY tray set' },
      { label: 'DIY Dino & Safari Trays', to: '/shop?category=diy-painting', description: 'T-Rex, Triceratops, lion & teddy' },
      { label: 'Guardian Angel & Décor', to: '/shop?category=home-decor', description: 'Sculptural vanity & mantel trays' },
      { label: 'Festive & Holiday Gifts', to: '/shop?category=gifts', description: 'Christmas & keepsake trays' },
    ],
  },
  {
    label: 'Resin Moulds',
    to: '/resin-moulds',
    dropdown: [
      { label: 'All Cast Designs', to: '/resin-moulds' },
      { label: 'Dino & Safari Casts', to: '/resin-moulds?sub=dino-animal-trays' },
      { label: 'Angel Vanity Casts', to: '/resin-moulds?sub=angel-sculptures' },
      { label: 'Christmas Figurine Casts', to: '/resin-moulds?sub=festival-gifts' },
    ],
  },
  {
    label: 'DIY Painting',
    to: '/diy-painting',
    dropdown: [
      { label: 'All Paintable Trays', to: '/diy-painting' },
      { label: 'Dino & Safari Trays', to: '/diy-painting?sub=dino-animal-trays' },
      { label: 'Christmas Paint Trays', to: '/diy-painting?sub=festival-gifts' },
      { label: 'Angel Décor Painting', to: '/diy-painting?sub=angel-sculptures' },
    ],
  },
  {
    label: 'Home Décor',
    to: '/home-decor',
    dropdown: [
      { label: 'All Home Décor', to: '/home-decor' },
      { label: 'Guardian Angel Trays', to: '/home-decor?sub=angel-sculptures' },
      { label: 'Collector Keepsake Trays', to: '/home-decor?sub=decorative-trays' },
      { label: 'Festive Centerpieces', to: '/home-decor?sub=handmade-gifts' },
    ],
  },
  { label: 'Gifts', to: '/gifts' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];
