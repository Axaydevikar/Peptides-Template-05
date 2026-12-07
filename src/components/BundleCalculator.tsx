import { useState } from 'react';

const UNIT_PRICE = 80;

function getDiscountRate(vials: number): number {
  if (vials >= 10) return 0.2;
  if (vials >= 5) return 0.1;
  if (vials >= 3) return 0.05;
  return 0;
}

export function BundleCalculator() {
  const [vials, setVials] = useState(10);

  const subtotal = vials * UNIT_PRICE;
  const discountRate = getDiscountRate(vials);
  const discountAmount = subtotal * discountRate;
  const total = subtotal - discountAmount;
  const progressPercent = ((vials - 1) / (10 - 1)) * 100;

  return (
    <section id="bundles" className="bg-[#030b1f] w-full">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-[120px] py-16 sm:py-[80px] lg:py-[112px]">
        <div className="bg-[#071634] border border-[rgba(95,225,255,0.16)] flex flex-col lg:flex-row gap-8 lg:gap-10 items-start lg:items-center justify-between p-5 sm:p-8 lg:p-[40px] rounded-[24px] sm:rounded-[28px] w-full">
          {/* Left Copy */}
          <div className="flex flex-col gap-4 sm:gap-[18px] items-start w-full lg:w-[360px] xl:w-[460px] shrink-0">
            <span className="font-bold leading-[1.2] text-[12px] text-[#5fe1ff] tracking-[1.44px] uppercase">
              BUNDLE CALCULATOR
            </span>
            <h2 className="font-extrabold leading-[1.04] text-[34px] sm:text-[48px] xl:text-[56px] text-white tracking-[-1.12px]">
              Model your order before you buy.
            </h2>
            <p className="font-normal leading-[1.6] text-[15px] sm:text-[16px] text-[rgba(255,255,255,0.6)] max-w-[420px]">
              Drag to set the number of vials. Tiers apply automatically: 3+ 5%, 5+ 10%, 10+ 20%.
            </p>
          </div>

          {/* Right Interactive Calculator */}
          <div className="bg-[rgba(255,255,255,0.03)] border border-[rgba(95,225,255,0.12)] flex flex-col gap-[22px] items-start p-5 sm:p-[28px] rounded-[20px] w-full lg:flex-1 lg:max-w-[620px] min-w-0">
            <div className="flex items-center justify-between w-full">
              <span className="font-bold leading-[1.2] text-[12px] text-[rgba(255,255,255,0.55)] tracking-[1.44px] uppercase">
                Vials in bundle
              </span>
              <span className="font-extrabold leading-[1.08] text-[36px] sm:text-[40px] text-[#5fe1ff] tracking-[-0.6px]">
                {vials}
              </span>
            </div>

            {/* Interactive Range Slider styled to match Figma 0d373.svg */}
            <div className="relative h-[28px] w-full flex items-center select-none">
              <div className="absolute inset-x-0 h-[6px] rounded-[3px] bg-white/10 overflow-hidden pointer-events-none">
                <div
                  className="h-full rounded-[3px]"
                  style={{
                    width: `${progressPercent}%`,
                    backgroundImage: 'linear-gradient(90deg, #5FE1FF 0%, #0A84E8 100%)',
                  }}
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute size-[28px] rounded-full bg-[#5fe1ff] -translate-x-1/2"
                style={{
                  left: `calc(${progressPercent}% + ${14 - (progressPercent / 100) * 28}px)`,
                  boxShadow: '0px 10px 30px -6px rgba(34, 176, 242, 0.45)',
                }}
              />
              <input
                type="range"
                min={1}
                max={10}
                step={1}
                value={vials}
                onChange={(e) => setVials(Number(e.target.value))}
                aria-label="Vials in bundle"
                className="relative z-10 w-full h-[28px] opacity-0 cursor-pointer"
              />
            </div>

            {/* Summary Cells */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-[12px] w-full">
              <div className="bg-[rgba(255,255,255,0.03)] border border-[rgba(95,225,255,0.1)] flex flex-col gap-[4px] items-start p-4 rounded-[14px]">
                <span className="font-bold leading-[1.2] text-[10px] text-[rgba(255,255,255,0.5)] tracking-[1.2px] uppercase">
                  Subtotal
                </span>
                <span className="font-extrabold leading-[1.15] text-[20px] xl:text-[24px] text-white tracking-[-0.24px]">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <div className="bg-[rgba(255,255,255,0.03)] border border-[rgba(95,225,255,0.1)] flex flex-col gap-[4px] items-start p-4 rounded-[14px]">
                <span className="font-bold leading-[1.2] text-[10px] text-[rgba(255,255,255,0.5)] tracking-[1.2px] uppercase">
                  Bundle discount
                </span>
                <span className="font-extrabold leading-[1.15] text-[20px] xl:text-[24px] text-[#12b76a] tracking-[-0.24px]">
                  −${discountAmount.toFixed(2)}
                </span>
              </div>

              <div className="bg-[rgba(255,255,255,0.03)] border border-[rgba(95,225,255,0.1)] flex flex-col gap-[4px] items-start p-4 rounded-[14px]">
                <span className="font-bold leading-[1.2] text-[10px] text-[rgba(255,255,255,0.5)] tracking-[1.2px] uppercase">
                  You pay
                </span>
                <span className="font-extrabold leading-[1.15] text-[20px] xl:text-[24px] text-[#5fe1ff] tracking-[-0.24px]">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>

            <p className="font-normal leading-[1.5] text-[14px] text-[rgba(255,255,255,0.45)]">
              Example: {vials} × Retatrutide 10mg at $100.00 CAD.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
