import { useState, useMemo, useEffect } from 'react';
import type { Product } from '../../data/products';
import type { SubcategoryOption } from '../../data/categories';
import { FilterSidebar, type FilterOption } from './FilterSidebar';
import { ProductGrid } from './ProductGrid';
import { SubcategoryStripCard } from '../categories/CategoryCard';
import { BiIcon } from '../common/BiIcon';

export type SortKey = 'popular' | 'price-asc' | 'price-desc' | 'rating';

interface CatalogCollectionViewProps {
  title: string;
  products: Product[];
  subcategories: SubcategoryOption[];
  initialSubcategory?: string;
  initialSearch?: string;
  filterByCategorySlug?: boolean;
  priceCeiling?: number;
}

export function CatalogCollectionView({
  title,
  products,
  subcategories,
  initialSubcategory = 'all',
  initialSearch = '',
  filterByCategorySlug = false,
  priceCeiling = 1800,
}: CatalogCollectionViewProps) {
  const [selectedSub, setSelectedSub] = useState(initialSubcategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [maxPrice, setMaxPrice] = useState(priceCeiling);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState<SortKey>('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSelectedSub(initialSubcategory);
  }, [initialSubcategory]);

  useEffect(() => {
    setSearchQuery(initialSearch);
  }, [initialSearch]);

  const filterOptions: FilterOption[] = useMemo(() => {
    return subcategories.map((sub) => {
      if (sub.id === 'all') {
        return { id: sub.id, label: sub.label, count: products.length };
      }
      const count = products.filter((p) =>
        filterByCategorySlug ? p.category === sub.id : p.subcategory === sub.id
      ).length;
      return { id: sub.id, label: sub.label, count };
    });
  }, [subcategories, products, filterByCategorySlug]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      if (selectedSub !== 'all') {
        const matchesSub = filterByCategorySlug
          ? p.category === selectedSub
          : p.subcategory === selectedSub;
        if (!matchesSub) return false;
      }

      if (p.price > maxPrice) return false;
      if (inStockOnly && p.availability === 'Out of Stock') return false;
      if (minRating > 0 && p.rating < minRating) return false;

      if (q) {
        const matchText =
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q);
        if (!matchText) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    } else {
      sorted.sort((a, b) => a.popularRank - b.popularRank);
    }

    return sorted;
  }, [
    products,
    selectedSub,
    filterByCategorySlug,
    maxPrice,
    inStockOnly,
    minRating,
    searchQuery,
    sortBy,
  ]);

  const resetAll = () => {
    setSelectedSub('all');
    setSearchQuery('');
    setMaxPrice(priceCeiling);
    setInStockOnly(false);
    setMinRating(0);
    setSortBy('popular');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-7">
      {subcategories.length > 1 && (
        <div
          className="flex items-center gap-3 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0"
          role="region"
          aria-label="Subcategory quick filters"
        >
          {subcategories.map((sub) => (
            <SubcategoryStripCard
              key={sub.id}
              label={sub.label}
              image={sub.image}
              imagePosition={sub.imagePosition}
              imageFit={sub.imageFit}
              active={selectedSub === sub.id}
              onClick={() => setSelectedSub(sub.id)}
            />
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <div className="hidden lg:block lg:col-span-3 sticky top-24">
          <FilterSidebar
            title={filterByCategorySlug ? 'Filter Products' : 'Categories'}
            options={filterOptions}
            selectedOption={selectedSub}
            onSelectOption={setSelectedSub}
            maxPrice={maxPrice}
            priceCeiling={priceCeiling}
            onPriceChange={setMaxPrice}
            inStockOnly={inStockOnly}
            onToggleInStock={setInStockOnly}
            minRating={minRating}
            onSelectMinRating={setMinRating}
            onReset={resetAll}
          />
        </div>

        <div className="lg:col-span-9 space-y-5">
          <div className="bg-white rounded-2xl border border-[#102C59]/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-1 h-6 rounded-full bg-[#70258F]" aria-hidden="true" />
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#102C59]">
                  {title}{' '}
                  <span className="text-sm font-sans font-medium text-[#737373] tabular-nums">
                    ({filteredProducts.length})
                  </span>
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen((v) => !v)}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#102C59]/15 text-xs font-semibold text-[#102C59] cursor-pointer"
              >
                <BiIcon name="sliders" className="text-xs text-[#70258F]" />
                <span>Filters</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1 sm:flex-initial sm:w-52">
                <BiIcon
                  name="search"
                  className="text-xs text-[#737373] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search items..."
                  aria-label="Filter products by keyword"
                  className="w-full h-9 pl-9 pr-7 rounded-xl border border-[#102C59]/15 bg-[#FFFEFA] text-xs sm:text-sm text-[#102C59] placeholder:text-[#737373] focus:border-[#70258F] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[#737373] hover:text-[#102C59] cursor-pointer"
                  >
                    <BiIcon name="x-lg" className="text-xs" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="sort-select" className="text-xs font-medium text-[#737373] whitespace-nowrap">
                  Sort by:
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  className="h-9 px-3 rounded-xl border border-[#102C59]/15 bg-[#FFFEFA] text-xs sm:text-sm font-medium text-[#102C59] focus:border-[#70258F] focus:outline-none cursor-pointer"
                >
                  <option value="popular">Popular</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>

              <div className="inline-flex items-center rounded-xl border border-[#102C59]/15 p-0.5 bg-[#FFFEFA]">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  aria-pressed={viewMode === 'grid'}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-[#70258F] text-white'
                      : 'text-[#737373] hover:text-[#102C59]'
                  }`}
                >
                  <BiIcon name="grid-fill" className="text-sm" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  aria-pressed={viewMode === 'list'}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-[#70258F] text-white'
                      : 'text-[#737373] hover:text-[#102C59]'
                  }`}
                >
                  <BiIcon name="list-ul" className="text-base" />
                </button>
              </div>
            </div>
          </div>

          {mobileFiltersOpen && (
            <div className="lg:hidden">
              <FilterSidebar
                title={filterByCategorySlug ? 'Filter Products' : 'Categories'}
                options={filterOptions}
                selectedOption={selectedSub}
                onSelectOption={(id) => {
                  setSelectedSub(id);
                }}
                maxPrice={maxPrice}
                priceCeiling={priceCeiling}
                onPriceChange={setMaxPrice}
                inStockOnly={inStockOnly}
                onToggleInStock={setInStockOnly}
                minRating={minRating}
                onSelectMinRating={setMinRating}
                onReset={resetAll}
              />
            </div>
          )}

          <ProductGrid
            products={filteredProducts}
            viewMode={viewMode}
            onResetFilters={resetAll}
            columns={3}
          />
        </div>
      </div>
    </div>
  );
}
