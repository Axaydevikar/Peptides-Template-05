import { imgVialUnlabeled, imgIconArrow } from '../assets';
import { ProductCategory, SMALL_CATEGORIES } from '../data/catalog';

interface CategoriesProps {
  onSelectCategory: (category: 'All' | ProductCategory) => void;
}

export function Categories({ onSelectCategory }: CategoriesProps) {
  return (
    <section className="bg-[#030b1f] w-full">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-[120px] py-16 sm:py-[80px] lg:py-[112px] flex flex-col gap-8 sm:gap-[40px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 w-full">
          <div className="flex flex-col gap-[12px] items-start">
            <span className="font-bold leading-[1.2] text-[12px] text-[#5fe1ff] tracking-[1.44px] uppercase">
              Research areas
            </span>
            <h2 className="font-extrabold leading-[1.04] text-[34px] sm:text-[48px] lg:text-[56px] text-white tracking-[-1.12px]">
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
            className="lg:col-span-6 cursor-pointer group border border-[rgba(95,225,255,0.16)] hover:border-[rgba(95,225,255,0.45)] transition-colors min-h-[340px] sm:h-[440px] overflow-hidden relative rounded-[24px] flex flex-col justify-between p-6 sm:p-[31px]"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 590 440' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(29.5 0 0 22 413 308)'><stop stop-color='rgba(10,132,232,0.45)' offset='0'/><stop stop-color='rgba(10,132,232,0)' offset='1'/></radialGradient></defs></svg>\"), linear-gradient(90deg, rgb(7, 22, 52) 0%, rgb(7, 22, 52) 100%)",
            }}
          >
            <div className="absolute right-[-72px] sm:right-[-36px] xl:left-[180px] xl:right-auto w-[250px] sm:w-[360px] xl:w-[440px] h-[250px] sm:h-[360px] xl:h-[380px] bottom-[-12px] sm:top-[32px] opacity-70 sm:opacity-100 transition-transform duration-300 group-hover:scale-[1.03]">
              <img
                alt="Metabolic Research vial"
                className="object-contain pointer-events-none size-full"
                src={imgVialUnlabeled}
              />
            </div>

            <div className="relative z-10 flex flex-col gap-3 max-w-[260px] sm:max-w-[300px]">
              <p className="font-bold leading-[1.2] text-[12px] text-[#5fe1ff] tracking-[1.44px] uppercase">
                14 products
              </p>
              <h3 className="font-extrabold leading-[1.04] text-[36px] sm:text-[48px] xl:text-[56px] text-white tracking-[-1.12px]">
                Metabolic Research
              </h3>
              <p className="font-normal leading-[1.5] text-[14px] text-[rgba(255,255,255,0.7)] sm:text-[rgba(255,255,255,0.6)] max-w-[220px] sm:max-w-[240px]">
                Retatrutide, Tirzepatide, GLP-1 (S), Cagrilintide.
              </p>
            </div>

            <div className="relative z-10 mt-6 self-start border border-[rgba(95,225,255,0.5)] bg-[rgba(7,22,52,0.75)] sm:bg-transparent group-hover:bg-[rgba(95,225,255,0.12)] transition-colors flex gap-[8px] items-center px-[16px] py-[10px] rounded-[10px]">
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
                className="cursor-pointer group text-left border border-[rgba(95,225,255,0.12)] hover:border-[rgba(95,225,255,0.45)] transition-colors h-[180px] sm:h-[210px] overflow-hidden relative rounded-[20px] p-5 sm:p-[21px] flex flex-col items-start justify-start"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 295 210' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(14.75 0 0 10.5 250.75 168)'><stop stop-color='rgba(95,225,255,0.18)' offset='0'/><stop stop-color='rgba(95,225,255,0)' offset='1'/></radialGradient></defs></svg>\"), linear-gradient(90deg, rgb(7, 22, 52) 0%, rgb(7, 22, 52) 100%)",
                }}
              >
                <div className="absolute right-[-28px] sm:right-[-24px] w-[160px] sm:w-[180px] xl:w-[200px] h-[145px] sm:h-[165px] xl:h-[175px] bottom-0 sm:top-[24px] opacity-85 sm:opacity-100 transition-transform duration-300 group-hover:scale-[1.04]">
                  <img
                    alt={cat.title}
                    className="object-contain pointer-events-none size-full"
                    src={cat.image}
                  />
                </div>
                <p className="relative z-10 font-bold leading-[1.2] text-[12px] text-[rgba(95,225,255,0.8)] tracking-[1.44px] uppercase">
                  {cat.count}
                </p>
                <p className="relative z-10 font-bold leading-[1.25] text-[19px] sm:text-[20px] text-white mt-2 tracking-[-0.1px] max-w-[155px]">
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
