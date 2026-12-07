import { imgVialUnlabeled, imgIconArrow } from '../assets';
import { ProductCategory, SMALL_CATEGORIES } from '../data/catalog';

interface CategoriesProps {
  onSelectCategory: (category: 'All' | ProductCategory) => void;
}

export function Categories({ onSelectCategory }: CategoriesProps) {
  return (
    <section className="bg-[#030b1f] w-full">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[120px] py-[80px] lg:py-[112px] flex flex-col gap-[40px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 w-full">
          <div className="flex flex-col gap-[12px] items-start">
            <span className="font-bold leading-[1.2] text-[12px] text-[#5fe1ff] tracking-[1.44px] uppercase">
              Research areas
            </span>
            <h2 className="font-extrabold leading-[1.04] text-[40px] sm:text-[56px] text-white tracking-[-1.12px]">
              Pick a research area.
            </h2>
          </div>
          <p className="font-normal leading-[1.6] text-[16px] text-[rgba(255,255,255,0.6)]">
            Every compound links to its lot data.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[20px] w-full">
          {/* Large Metabolic Card */}
          <div
            onClick={() => onSelectCategory('Metabolic')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectCategory('Metabolic');
              }
            }}
            className="lg:col-span-6 cursor-pointer group border border-[rgba(95,225,255,0.16)] hover:border-[rgba(95,225,255,0.45)] transition-colors h-[400px] sm:h-[440px] overflow-hidden relative rounded-[24px]"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 590 440' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(29.5 0 0 22 413 308)'><stop stop-color='rgba(10,132,232,0.45)' offset='0'/><stop stop-color='rgba(10,132,232,0)' offset='1'/></radialGradient></defs></svg>\"), linear-gradient(90deg, rgb(7, 22, 52) 0%, rgb(7, 22, 52) 100%)",
            }}
          >
            <div className="absolute right-[-36px] sm:left-[180px] w-[340px] sm:w-[440px] h-[340px] sm:h-[380px] top-[56px] sm:top-[32px] transition-transform duration-300 group-hover:scale-[1.03]">
              <img
                alt="Metabolic Research vial"
                className="object-contain pointer-events-none size-full"
                src={imgVialUnlabeled}
              />
            </div>

            <p className="absolute font-bold leading-[1.2] left-[31px] text-[12px] text-[#5fe1ff] top-[31px] tracking-[1.44px] uppercase">
              14 products
            </p>
            <div className="absolute font-extrabold leading-[1.04] left-[31px] text-[42px] sm:text-[56px] text-white top-[55px] tracking-[-1.12px] max-w-[300px]">
              <p className="mb-0">Metabolic</p>
              <p>Research</p>
            </div>
            <p className="absolute font-normal leading-[1.5] left-[31px] text-[14px] text-[rgba(255,255,255,0.6)] top-[168px] sm:top-[199px] max-w-[240px]">
              Retatrutide, Tirzepatide, GLP-1 (S), Cagrilintide.
            </p>
            <div className="absolute border border-[rgba(95,225,255,0.5)] group-hover:bg-[rgba(95,225,255,0.12)] transition-colors flex gap-[8px] items-center left-[31px] px-[16px] py-[10px] rounded-[10px] bottom-[29px]">
              <span className="font-bold leading-[1.5] text-[14px] text-[#5fe1ff]">
                Explore
              </span>
              <img alt="" className="block size-[16px]" src={imgIconArrow} />
            </div>
          </div>

          {/* 4 Smaller Category Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-[20px]">
            {SMALL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.filterCategory)}
                className="cursor-pointer group text-left border border-[rgba(95,225,255,0.12)] hover:border-[rgba(95,225,255,0.45)] transition-colors h-[210px] overflow-hidden relative rounded-[20px]"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 295 210' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(14.75 0 0 10.5 250.75 168)'><stop stop-color='rgba(95,225,255,0.18)' offset='0'/><stop stop-color='rgba(95,225,255,0)' offset='1'/></radialGradient></defs></svg>\"), linear-gradient(90deg, rgb(7, 22, 52) 0%, rgb(7, 22, 52) 100%)",
                }}
              >
                <div className="absolute left-[105px] w-[210px] h-[175px] top-[24px] transition-transform duration-300 group-hover:scale-[1.04]">
                  <img
                    alt={cat.title}
                    className="object-contain pointer-events-none size-full"
                    src={cat.image}
                  />
                </div>
                <p className="absolute font-bold leading-[1.2] left-[21px] text-[12px] text-[rgba(95,225,255,0.8)] top-[23px] tracking-[1.44px] uppercase">
                  {cat.count}
                </p>
                <p className="absolute font-bold leading-[1.25] left-[21px] text-[20px] text-white top-[45px] tracking-[-0.1px] w-[150px]">
                  {cat.title}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
