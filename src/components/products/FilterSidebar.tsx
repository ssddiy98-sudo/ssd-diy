import { formatINR } from '../../utils/format';
import { BiIcon } from '../common/BiIcon';

export interface FilterOption {
  id: string;
  label: string;
  count: number;
}

interface FilterSidebarProps {
  title?: string;
  options: FilterOption[];
  selectedOption: string;
  onSelectOption: (id: string) => void;
  maxPrice: number;
  priceCeiling: number;
  onPriceChange: (price: number) => void;
  inStockOnly: boolean;
  onToggleInStock: (val: boolean) => void;
  minRating: number;
  onSelectMinRating: (rating: number) => void;
  onReset: () => void;
}

export function FilterSidebar({
  title = 'Categories',
  options,
  selectedOption,
  onSelectOption,
  maxPrice,
  priceCeiling,
  onPriceChange,
  inStockOnly,
  onToggleInStock,
  minRating,
  onSelectMinRating,
  onReset,
}: FilterSidebarProps) {
  return (
    <aside className="space-y-4" aria-label="Product filters">
      <div className="bg-white rounded-2xl border border-[#102C59]/10 p-4 shadow-xs">
        <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-[#102C59]/8">
          <div className="flex items-center gap-2">
            <BiIcon name="sliders" className="text-sm text-[#70258F]" />
            <h3 className="font-serif text-base font-bold text-[#102C59]">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-medium text-[#737373] hover:text-[#70258F] inline-flex items-center gap-1 cursor-pointer"
          >
            <BiIcon name="arrow-counterclockwise" className="text-xs" />
            <span>Reset</span>
          </button>
        </div>

        <ul className="space-y-1">
          {options.map((opt) => {
            const active = selectedOption === opt.id;
            return (
              <li key={opt.id}>
                <button
                  type="button"
                  onClick={() => onSelectOption(opt.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#70258F]/10 text-[#70258F] font-semibold'
                      : 'text-[#17243A] hover:bg-[#F7F5F0]'
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  <span className="flex items-center gap-1 text-xs text-[#737373] tabular-nums shrink-0">
                    ({opt.count})
                    <BiIcon name="chevron-right" className="text-[11px]" />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="bg-white rounded-2xl border border-[#102C59]/10 p-4 shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-serif text-base font-bold text-[#102C59]">Filter by Price</h3>
          <span className="text-xs font-semibold text-[#70258F] tabular-nums">
            Up to {formatINR(maxPrice)}
          </span>
        </div>

        <input
          type="range"
          min={149}
          max={priceCeiling}
          step={50}
          value={maxPrice}
          onChange={(e) => onPriceChange(Number(e.target.value))}
          aria-label="Maximum product price"
          className="w-full ssd-range"
        />

        <div className="mt-2 flex items-center justify-between text-xs text-[#737373] tabular-nums">
          <span>₹149</span>
          <span>{formatINR(priceCeiling)}</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#102C59]/10 p-4 shadow-xs space-y-4">
        <div>
          <h3 className="font-serif text-base font-bold text-[#102C59] mb-2.5">Availability</h3>
          <label className="flex items-center gap-2.5 text-sm text-[#17243A] cursor-pointer">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => onToggleInStock(e.target.checked)}
              className="w-4 h-4 rounded accent-[#70258F] cursor-pointer"
            />
            <span>Exclude Out of Stock</span>
          </label>
        </div>

        <div className="pt-3 border-t border-[#102C59]/8">
          <h3 className="font-serif text-base font-bold text-[#102C59] mb-2.5">Customer Rating</h3>
          <div className="space-y-1.5">
            {[
              { value: 0, label: 'All Ratings' },
              { value: 4.8, label: '4.8 ★ & above' },
              { value: 4.5, label: '4.5 ★ & above' },
            ].map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => onSelectMinRating(item.value)}
                className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  minRating === item.value
                    ? 'bg-[#70258F]/10 text-[#70258F]'
                    : 'text-[#17243A] hover:bg-[#F7F5F0]'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <BiIcon name="star-fill" className="text-[11px] text-[#F58220]" />
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
