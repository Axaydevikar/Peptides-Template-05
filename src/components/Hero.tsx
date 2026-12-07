import {
  imgIconCheck2,
  imgIconDoc1,
  imgVialUnlabeled,
  imgVector,
  imgVector1,
} from '../assets';
import { Button } from './Button';

interface HeroProps {
  onShopClick: () => void;
  onReadCoaClick: () => void;
}

const COA_ROWS = [
  { label: 'Compound', value: 'Retatrutide 10mg', highlight: false },
  { label: 'Lot', value: 'NXP-RETA-02', highlight: false },
  { label: 'Purity (HPLC)', value: '99.63%', highlight: true },
  { label: 'Identity (MS)', value: 'Confirmed', highlight: false },
  { label: 'Endotoxin', value: 'Pass · USP <85>', highlight: false },
  { label: 'Tested', value: 'Sep 26, 2026', highlight: false },
];

export function Hero({ onShopClick, onReadCoaClick }: HeroProps) {
  return (
    <section
      className="w-full overflow-hidden"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1440 725' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(57.6 0 0 29 72 652.5)'><stop stop-color='rgba(95,225,255,0.12)' offset='0'/><stop stop-color='rgba(95,225,255,0)' offset='1'/></radialGradient></defs></svg>\"), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1440 725' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(72 0 0 36.25 1224 217.5)'><stop stop-color='rgba(10,132,232,0.35)' offset='0'/><stop stop-color='rgba(10,132,232,0)' offset='1'/></radialGradient></defs></svg>\"), linear-gradient(90deg, rgb(3, 11, 31) 0%, rgb(3, 11, 31) 100%)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-[120px] pt-12 sm:pt-[64px] lg:pt-[96px] pb-16 sm:pb-[80px] lg:pb-[112px]">
        <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-10 lg:gap-12 xl:gap-8">
          {/* Left Copy */}
          <div className="flex flex-col gap-5 sm:gap-[28px] items-start w-full max-w-[560px]">
            <div className="bg-[rgba(18,183,106,0.12)] border border-[rgba(18,183,106,0.4)] flex gap-[8px] items-center px-[12px] py-[6px] rounded-[8px]">
              <img alt="" className="block size-[14px] shrink-0" src={imgIconCheck2} />
              <span
                className="font-bold leading-[1.2] text-[11px] sm:text-[12px] text-[#12b76a] tracking-[1.44px] uppercase"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                LOT NXP-RETA-02 VERIFIED
              </span>
            </div>

            <h1
              className="font-extrabold leading-[1.04] sm:leading-none text-[36px] sm:text-[56px] lg:text-[64px] xl:text-[72px] text-white tracking-[-1.1px] sm:tracking-[-1.8px]"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              <span className="text-[#5fe1ff]">99.63%</span>
              <span> pure. Every lot, on the record.</span>
            </h1>

            <p
              className="font-normal leading-[1.6] text-[16px] sm:text-[18px] text-[rgba(255,255,255,0.7)] max-w-[520px]"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              We publish the full certificate for every batch: HPLC purity, MS identity, endotoxin
              and heavy metals. Read the data before you order.
            </p>

            <div className="flex flex-wrap gap-[12px] items-center w-full sm:w-auto">
              <Button label="Shop verified lots" onClick={onShopClick} className="w-full sm:w-auto" />
              <Button
                label="Read the COA"
                showArrow={false}
                variant="Outline"
                onClick={onReadCoaClick}
                className="w-full sm:w-auto"
              />
            </div>

            <p
              className="font-medium leading-[1.5] text-[13px] sm:text-[14px] text-[rgba(95,225,255,0.7)] tracking-[0.56px]"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              HPLC · MS · USP &lt;85&gt; · USP &lt;233&gt;
            </p>
          </div>

          {/* Right COA Dashboard Card */}
          <div className="bg-[#071634] border border-[rgba(95,225,255,0.18)] drop-shadow-[0px_10px_15px_rgba(34,176,242,0.45)] flex flex-col gap-[20px] items-start p-5 sm:p-[28px] rounded-[24px] w-full max-w-[584px] shrink-0">
            <div className="flex flex-wrap items-center justify-between gap-2.5 w-full">
              <div className="flex gap-[10px] items-center min-w-0">
                <img alt="" className="block size-[20px] shrink-0" src={imgIconDoc1} />
                <p
                  className="font-bold leading-[1.25] text-[17px] sm:text-[20px] text-white tracking-[-0.1px]"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Certificate of analysis
                </p>
              </div>
              <div className="bg-[rgba(18,183,106,0.16)] flex items-start px-[10px] sm:px-[12px] py-[5px] sm:py-[6px] rounded-[999px] shrink-0">
                <span className="font-bold leading-[1.2] text-[11px] sm:text-[12px] text-[#12b76a] tracking-[1.44px] uppercase whitespace-nowrap">
                  ALL TESTS PASS
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-[20px] items-center w-full">
              <div
                className="h-[190px] sm:h-[220px] overflow-hidden relative rounded-[16px] shrink-0 w-full sm:w-[180px]"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.03) 100%), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 180 220' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(9 0 0 11 90 132)'><stop stop-color='rgba(10,132,232,0.35)' offset='0'/><stop stop-color='rgba(10,132,232,0)' offset='1'/></radialGradient></defs></svg>\")",
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center p-2">
                  <img
                    alt="Retatrutide 10mg vial"
                    className="h-full w-auto max-w-none object-contain pointer-events-none scale-[1.18]"
                    src={imgVialUnlabeled}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-[10px] items-start leading-[1.5] text-[14px] w-full flex-1">
                {COA_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="border-b border-[rgba(255,255,255,0.08)] flex items-start justify-between gap-3 pb-[8px] w-full"
                  >
                    <span className="font-normal text-[rgba(255,255,255,0.55)]">
                      {row.label}
                    </span>
                    <span
                      className={`font-semibold text-right ${
                        row.highlight ? 'text-[#5fe1ff]' : 'text-white'
                      }`}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-[8px] items-start w-full">
              <p className="font-bold leading-[1.2] text-[12px] text-[rgba(255,255,255,0.5)] tracking-[1.44px] uppercase">
                HPLC chromatogram
              </p>
              <div className="h-[112px] sm:h-[124px] overflow-hidden relative w-full max-w-[528px]">
                <div className="absolute top-0 left-0 right-0 h-[1px]">
                  <img alt="" className="block w-full h-[1px]" src={imgVector} />
                </div>
                <div className="absolute top-[32.26%] left-0 right-0 h-[1px]">
                  <img alt="" className="block w-full h-[1px]" src={imgVector} />
                </div>
                <div className="absolute top-[64.52%] left-0 right-0 h-[1px]">
                  <img alt="" className="block w-full h-[1px]" src={imgVector} />
                </div>
                <div className="absolute top-[96.77%] left-0 right-0 h-[1px]">
                  <img alt="" className="block w-full h-[1px]" src={imgVector} />
                </div>
                <div className="absolute inset-[13.87%_0_4.11%_0]">
                  <div className="absolute inset-[-3.84%_0_-0.98%_0]">
                    <img
                      alt="HPLC chromatogram trace showing main peak at 99.63%"
                      className="block w-full h-full object-fill"
                      src={imgVector1}
                    />
                  </div>
                </div>
                <p className="absolute font-normal top-[2.42%] right-2 sm:right-auto sm:left-[57.95%] leading-normal text-[#5fe1ff] text-[10px] sm:text-[11px] whitespace-nowrap">
                  main peak 99.63%
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
