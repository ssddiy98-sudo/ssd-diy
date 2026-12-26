import type { MainCategorySlug } from '../data/categories';

export function getStudioBackdropClass(
  category?: Exclude<MainCategorySlug, 'all'> | string,
  fit: 'cover' | 'contain' = 'contain'
): string {
  if (fit === 'cover') {
    return 'bg-[#F7F5F0]';
  }

  switch (category) {
    case 'diy-painting':
      return 'bg-[radial-gradient(circle_at_50%_40%,#FFFFFF_0%,#FBF7EE_60%,#F2E9D8_100%)]';
    case 'gifts':
      return 'bg-[radial-gradient(circle_at_50%_40%,#FFFFFF_0%,#FAF6FC_60%,#EFE5F5_100%)]';
    case 'resin-moulds':
    case 'fruit-collection':
    case 'craft-supplies':
      return 'bg-[radial-gradient(circle_at_50%_40%,#FFFFFF_0%,#F3FAF9_60%,#E3F2F0_100%)]';
    case 'home-decor':
    default:
      return 'bg-[radial-gradient(circle_at_50%_40%,#FFFFFF_0%,#F8F6F1_60%,#ECE7DC_100%)]';
  }
}
