import { useMemo, useState } from 'react';
import { imgIconCheck1, imgIconPlus1, imgIconChev } from '../assets';
import { PRODUCTS, Product, ProductCategory } from '../data/catalog';

type SortOption = 'purity' | 'price-asc' | 'price-desc';

interface ProductsProps {
  activeCategory: 'All' | ProductCategory;
  onCategoryChange: (cat: 'All' | ProductCategory) => void;
  onAddToCart: (product: Product) => void;
}

const TABS: Array<'All' | ProductCategory> = ['All', 'Metabolic', 'Cellular', 'Neuro'];

const SORT_LABELS: Record<SortOption, string> = {
  purity: 'Sort: Purity',
  'price-asc': 'Sort: Price ↑',
  'price-desc': 'Sort: Price ↓',
};

export function Products({
  activeCategory,
  onCategoryChange,
  onAddToCart,
}: ProductsProps) {
  const [sortBy, setSortBy] = useState<SortOption>('purity');
  const [sortMenuOpen, setSortMenuOpen] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const visibleProducts = useMemo(() => {
    const filtered =
      activeCategory === 'All'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeCategory);

    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return b.purity - a.purity;
    });
  }, [activeCategory, sortBy]);

  const handleAdd = (product: Product) => {
    onAddToCart(product);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 900);
  };

  return (
    <section id="shop" className="bg-[#030b1f] w-full">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-[120px] py-16 sm:py-[80px] lg:py-[112px] flex flex-col gap-6 sm:gap-[32px]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 w-full">
          <div className="flex flex-col gap-[14px] items-start">
            <span className="font-bold leading-[1.2] text-[12px] text-[#5fe1ff] tracking-[1.44px] uppercase">
              VERIFIED CATALOGUE
            </span>
            <h2 className="font-extrabold leading-[1.04] text-[34px] sm:text-[48px] lg:text-[56px] text-white tracking-[-1.12px]">
              Every lot, every result.
            </h2>
          </div>

          <div className="flex flex-wrap gap-[10px] sm:gap-[12px] items-center">
            <div className="flex flex-wrap gap-[8px] items-start">
              {TABS.map((tab) => {
                const isActive = activeCategory === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => onCategoryChange(tab)}
                    className={`cursor-pointer px-3.5 sm:px-[18px] py-2 sm:py-[10px] rounded-[10px] font-semibold leading-[1.2] text-[13px] sm:text-[14px] transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-[#5fe1ff] text-[#030b1f]'
                        : 'bg-[rgba(255,255,255,0.04)] border border-[rgba(95,225,255,0.2)] text-white hover:border-[#5fe1ff]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setSortMenuOpen((o) => !o)}
                className="cursor-pointer border border-[rgba(95,225,255,0.2)] hover:border-[#5fe1ff] transition-colors flex gap-[8px] items-center px-[14px] py-2 sm:py-[10px] rounded-[10px]"
              >
                <span className="font-semibold leading-[1.2] text-[13px] sm:text-[14px] text-white whitespace-nowrap">
                  {SORT_LABELS[sortBy]}
                </span>
                <img alt="" className="block size-[14px]" src={imgIconChev} />
              </button>

              {sortMenuOpen && (
                <div className="absolute left-0 sm:left-auto sm:right-0 mt-2 w-[176px] bg-[#071634] border border-[rgba(95,225,255,0.25)] rounded-[12px] shadow-xl py-1.5 z-20">
                  {(Object.keys(SORT_LABELS) as SortOption[]).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setSortBy(option);
                        setSortMenuOpen(false);
                      }}
                      className={`cursor-pointer w-full text-left px-3.5 py-2 text-[13px] font-semibold transition-colors ${
                        sortBy === option
                          ? 'text-[#5fe1ff] bg-[rgba(95,225,255,0.08)]'
                          : 'text-white/80 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {SORT_LABELS[option]}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-[20px] w-full">
          {visibleProducts.map((product) => {
            const isJustAdded = justAddedId === product.id;
            return (
              <div
                key={product.id}
                className="bg-[#071634] border border-[rgba(95,225,255,0.14)] hover:border-[rgba(95,225,255,0.35)] transition-colors flex flex-col gap-[14px] items-start pb-[18px] pt-[10px] px-[10px] rounded-[20px]"
              >
                <div
                  className="h-[240px] overflow-hidden relative rounded-[14px] w-full"
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 265 240' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(11.925 0 0 10.8 132.5 180)'><stop stop-color='rgba(10,132,232,0.5)' offset='0'/><stop stop-color='rgba(10,132,232,0)' offset='1'/></radialGradient></defs></svg>\"), linear-gradient(90deg, rgb(10, 30, 68) 0%, rgb(10, 30, 68) 100%)",
                  }}
                >
                  <div className="absolute inset-x-0 top-[26px] bottom-[12px] flex items-center justify-center">
                    <img
                      alt={product.name}
                      className="h-full w-auto object-contain pointer-events-none"
                      src={product.image}
                    />
                  </div>
                  <div className="absolute bg-[rgba(95,225,255,0.12)] border border-[rgba(95,225,255,0.3)] flex gap-[6px] items-center left-[12px] px-[10px] py-[5px] rounded-[6px] top-[12px]">
                    <img alt="" className="block size-[12px]" src={imgIconCheck1} />
                    <span className="font-bold leading-[1.2] text-[10px] text-[#5fe1ff] tracking-[1.2px] uppercase whitespace-nowrap">
                      HPLC VERIFIED
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-[4px] items-start px-[6px] w-full">
                  <h3 className="font-bold leading-[1.25] text-[18px] text-white tracking-[-0.09px]">
                    {product.name}
                  </h3>
                  <p className="font-normal leading-[1.5] text-[14px] text-[rgba(255,255,255,0.55)]">
                    {product.detail}
                  </p>
                </div>

                <div className="flex items-center justify-between px-[6px] w-full mt-auto">
                  <span className="font-extrabold leading-[1.1] text-[22px] text-white tracking-[-0.22px]">
                    {product.priceFormatted}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleAdd(product)}
                    className={`cursor-pointer border transition-colors flex gap-[6px] items-center px-[14px] py-[10px] rounded-[10px] shrink-0 ${
                      isJustAdded
                        ? 'border-[#12b76a] bg-[rgba(18,183,106,0.18)]'
                        : 'border-[rgba(95,225,255,0.6)] hover:bg-[rgba(95,225,255,0.12)]'
                    }`}
                  >
                    {!isJustAdded && (
                      <img alt="" className="block size-[14px]" src={imgIconPlus1} />
                    )}
                    <span
                      className={`font-bold leading-[1.2] text-[14px] whitespace-nowrap ${
                        isJustAdded ? 'text-[#12b76a]' : 'text-[#5fe1ff]'
                      }`}
                    >
                      {isJustAdded ? 'Added' : 'Add'}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
