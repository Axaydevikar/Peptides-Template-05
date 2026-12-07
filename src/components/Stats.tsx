import { imgEllipse } from '../assets';
import { SYSTEM_STATS } from '../data/catalog';

export function Stats() {
  return (
    <section id="stats" className="bg-[#030b1f] w-full">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-[120px] py-14 sm:py-[64px] lg:py-[80px] flex flex-col gap-[24px]">
        <span className="font-bold leading-[1.2] text-[12px] text-[#5fe1ff] tracking-[1.44px] uppercase">
          SYSTEM STATUS
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px] w-full">
          {SYSTEM_STATS.map((stat) => (
            <div
              key={stat.id}
              className="bg-[#071634] border border-[rgba(95,225,255,0.14)] flex flex-col gap-[10px] items-start p-5 sm:p-[24px] rounded-[18px]"
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <span className="font-bold leading-[1.2] text-[10px] text-[rgba(255,255,255,0.5)] tracking-[1.2px] uppercase">
                  {stat.label}
                </span>
                <img alt="" className="block size-[8px] shrink-0" src={imgEllipse} />
              </div>

              <p className="font-extrabold leading-none text-[40px] sm:text-[44px] xl:text-[52px] text-[#5fe1ff] tracking-[-1.04px] whitespace-nowrap">
                {stat.value}
              </p>

              <p className="font-normal leading-[1.5] text-[14px] text-[rgba(255,255,255,0.6)]">
                {stat.description}
              </p>

              <div className="h-[32px] w-full overflow-hidden">
                <img
                  alt=""
                  className="block w-full h-[32px] object-fill"
                  src={stat.sparkline}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
