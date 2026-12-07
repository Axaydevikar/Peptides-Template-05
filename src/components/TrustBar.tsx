const TRUST_CELLS = [
  { label: 'Purity', value: 'HPLC ≥ 99%' },
  { label: 'Identity', value: 'MS confirmed' },
  { label: 'Endotoxin', value: 'USP <85> pass' },
  { label: 'Heavy metals', value: 'USP <233> pass' },
  { label: 'Dispatch', value: 'Same day, 2 PM EST' },
];

export function TrustBar() {
  return (
    <section className="bg-[#030b1f] w-full">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-[120px]">
        <div className="border-y border-[rgba(95,225,255,0.14)] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {TRUST_CELLS.map((cell, index) => (
            <div
              key={cell.label}
              className={`flex flex-col gap-[6px] items-start px-3 sm:px-5 xl:px-[24px] py-4 sm:py-[22px] ${
                index === TRUST_CELLS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
              } ${
                index > 0 ? 'lg:border-l lg:border-[rgba(95,225,255,0.14)]' : ''
              } ${
                index >= 2 ? 'border-t border-[rgba(95,225,255,0.14)] sm:border-t-0' : ''
              } ${
                index >= 3 ? 'sm:border-t sm:border-[rgba(95,225,255,0.14)] lg:border-t-0' : ''
              } ${
                index % 2 === 1 ? 'border-l border-[rgba(95,225,255,0.14)] sm:border-l-0' : ''
              }`}
            >
              <span className="font-bold leading-[1.2] text-[11px] sm:text-[12px] text-[rgba(95,225,255,0.7)] tracking-[1.44px] uppercase">
                {cell.label}
              </span>
              <span className="font-bold leading-[1.25] text-[15px] sm:text-[18px] xl:text-[20px] text-white tracking-[-0.1px]">
                {cell.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
