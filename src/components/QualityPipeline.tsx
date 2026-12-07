import { imgIconCheck } from '../assets';
import { PIPELINE_STEPS } from '../data/catalog';

export function QualityPipeline() {
  return (
    <section id="quality" className="bg-[#030b1f] w-full">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-[120px] py-16 sm:py-[80px] lg:py-[112px] flex flex-col gap-10 sm:gap-[56px]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 w-full">
          <div className="flex flex-col gap-[14px] items-start">
            <span className="font-bold leading-[1.2] text-[12px] text-[#5fe1ff] tracking-[1.44px] uppercase">
              QUALITY PIPELINE
            </span>
            <h2 className="font-extrabold leading-[1.04] text-[34px] sm:text-[48px] lg:text-[56px] text-white tracking-[-1.12px]">
              From synthesis to your bench.
            </h2>
          </div>
          <p className="font-normal leading-[1.6] text-[16px] text-[rgba(255,255,255,0.6)] max-w-[340px]">
            Each node logs a record against the lot number.
          </p>
        </div>

        {/* Pipeline */}
        <div className="relative w-full">
          {/* Glowing horizontal connector on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute bg-gradient-to-r from-[rgba(95,225,255,0.1)] via-[rgba(95,225,255,0.8)] to-[rgba(95,225,255,0.1)] h-[2px] left-[80px] right-[80px] xl:left-[100px] xl:right-[100px] top-[52px]"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4 relative z-10">
            {PIPELINE_STEPS.map((step, index) => (
              <div
                key={step.id}
                className={`flex flex-col items-center text-center ${
                  index === PIPELINE_STEPS.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="bg-[#071634] border border-[rgba(95,225,255,0.5)] drop-shadow-[0px_10px_15px_rgba(34,176,242,0.45)] flex items-center justify-center rounded-[999px] size-[104px] shrink-0">
                  <img alt="" className="block size-[36px]" src={step.icon} />
                </div>

                <div className="bg-[rgba(18,183,106,0.14)] flex gap-[6px] items-center mt-[18px] px-[10px] py-[4px] rounded-[6px]">
                  <img alt="" className="block size-[12px]" src={imgIconCheck} />
                  <span className="font-bold leading-[1.2] text-[10px] text-[#12b76a] tracking-[1.2px] uppercase whitespace-nowrap">
                    {step.status}
                  </span>
                </div>

                <h3 className="font-bold leading-[1.25] text-[17px] text-white tracking-[-0.085px] mt-[14px] max-w-[220px]">
                  {step.title}
                </h3>
                <p className="font-normal leading-[1.5] text-[14px] text-[rgba(255,255,255,0.55)] mt-[10px] max-w-[215px]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
