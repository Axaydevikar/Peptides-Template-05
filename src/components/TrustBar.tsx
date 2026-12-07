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
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[120px]">
        <div className="border-y border-[rgba(95,225,255,0.14)] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {TRUST_CELLS.map((cell, index) => (
            <div
              key={cell.label}
              className={`flex flex-col gap-[6px] items-start px-[24px] py-[22px] ${
                index > 0 ? 'lg:border-l lg:border-[rgba(95,225,255,0.14)]' : ''
              }`}
            >
              <span className="font-bold leading-[1.2] text-[12px] text-[rgba(95,225,255,0.7)] tracking-[1.44px] uppercase whitespace-nowrap">
                {cell.label}
              </span>
              <span className="font-bold leading-[1.25] text-[18px] sm:text-[20px] text-white tracking-[-0.1px] whitespace-nowrap">
                {cell.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
