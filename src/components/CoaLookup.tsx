import React, { useEffect, useState } from 'react';
import { imgHplcChromatogram } from '../assets';
import { COA_RECORDS, CoaRecord } from '../data/catalog';
import { Button } from './Button';

interface CoaLookupProps {
  externalLot?: string | null;
}

export function CoaLookup({ externalLot }: CoaLookupProps) {
  const [query, setQuery] = useState('NXP-RETA-02');
  const [activeRecord, setActiveRecord] = useState<CoaRecord>(COA_RECORDS[0]);
  const [notFoundLot, setNotFoundLot] = useState<string | null>(null);

  const findLot = (lotQuery: string) => {
    const normalized = lotQuery.trim().toUpperCase();
    const match = COA_RECORDS.find((r) => r.lot.toUpperCase() === normalized);
    if (match) {
      setActiveRecord(match);
      setNotFoundLot(null);
    } else if (normalized) {
      setNotFoundLot(normalized);
    }
  };

  useEffect(() => {
    if (externalLot) {
      setQuery(externalLot);
      findLot(externalLot);
    }
  }, [externalLot]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    findLot(query);
  };

  const recentLots = COA_RECORDS.slice(0, 2);

  return (
    <section id="coa" className="bg-[#030b1f] w-full">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-[120px] py-16 sm:py-[80px] lg:py-[112px] flex flex-col gap-8 sm:gap-[40px]">
        <div className="flex flex-col gap-[14px] items-start">
          <span className="font-bold leading-[1.2] text-[12px] text-[#5fe1ff] tracking-[1.44px] uppercase">
            LOT LOOKUP
          </span>
          <h2 className="font-extrabold leading-[1.04] text-[34px] sm:text-[48px] lg:text-[56px] text-white tracking-[-1.12px]">
            Type a lot number. Get the data.
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-[20px] items-stretch w-full">
          {/* Left Lookup Panel */}
          <div className="bg-[#071634] border border-[rgba(95,225,255,0.16)] flex flex-col gap-[20px] items-start p-5 sm:p-[28px] rounded-[24px] w-full lg:w-[360px] xl:w-[440px] shrink-0">
            <span className="font-bold leading-[1.2] text-[12px] text-[rgba(255,255,255,0.55)] tracking-[1.44px] uppercase">
              Lot number
            </span>

            <form
              onSubmit={handleSubmit}
              className="bg-[rgba(255,255,255,0.04)] border border-[rgba(95,225,255,0.5)] flex h-[52px] sm:h-[56px] items-center gap-2 pl-3.5 sm:pl-[18px] pr-[6px] sm:pr-[8px] rounded-[12px] w-full"
            >
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Lot number"
                placeholder="NXP-RETA-02"
                className="flex-1 min-w-0 bg-transparent font-bold leading-[1.25] text-[16px] sm:text-[20px] text-[#5fe1ff] tracking-[-0.1px] focus:outline-none uppercase"
              />
              <Button label="Check" showArrow={false} type="submit" className="!py-2.5 sm:!py-[12px] !px-4 sm:!px-[22px]" />
            </form>

            {notFoundLot && (
              <p className="text-[13px] text-amber-300/90 leading-[1.4]">
                No archived certificate matched <span className="font-bold">{notFoundLot}</span>.
                Try <span className="font-semibold text-[#5fe1ff]">NXP-RETA-02</span> or{' '}
                <span className="font-semibold text-[#5fe1ff]">NP-RETA-02</span>.
              </p>
            )}

            <span className="font-bold leading-[1.2] text-[12px] text-[rgba(255,255,255,0.55)] tracking-[1.44px] uppercase">
              Recent lots
            </span>

            <div className="flex flex-col gap-[12px] w-full">
              {recentLots.map((item) => {
                const isSelected = activeRecord.lot === item.lot && !notFoundLot;
                return (
                  <button
                    key={item.lot}
                    type="button"
                    onClick={() => {
                      setQuery(item.lot);
                      setActiveRecord(item);
                      setNotFoundLot(null);
                    }}
                    className={`cursor-pointer text-left flex items-center justify-between px-[16px] py-[14px] rounded-[12px] w-full transition-colors ${
                      isSelected
                        ? 'bg-[rgba(95,225,255,0.08)] border border-[rgba(95,225,255,0.35)]'
                        : 'bg-[rgba(255,255,255,0.03)] border border-transparent hover:border-[rgba(95,225,255,0.2)]'
                    }`}
                  >
                    <div className="flex flex-col gap-[2px] items-start min-w-0">
                      <span className="font-bold leading-[1.25] text-[15px] sm:text-[16px] text-white tracking-[-0.08px]">
                        {item.lot}
                      </span>
                      <span className="font-normal leading-[1.5] text-[12px] text-[rgba(255,255,255,0.5)]">
                        {item.summary}
                      </span>
                    </div>
                    <span className="font-bold leading-[1.25] text-[15px] sm:text-[16px] text-[#5fe1ff] tracking-[-0.08px] shrink-0 ml-3">
                      {item.purity}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Result Panel */}
          <div className="bg-[#071634] border border-[rgba(95,225,255,0.16)] flex flex-col gap-[20px] items-start p-5 sm:p-[28px] rounded-[24px] flex-1 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3 w-full">
              <h3 className="font-bold leading-[1.25] text-[17px] sm:text-[20px] text-white tracking-[-0.1px] whitespace-pre-wrap">
                {`${activeRecord.compound}  ·  ${activeRecord.lot}`}
              </h3>
              <div className="bg-[rgba(18,183,106,0.16)] flex items-start px-[12px] py-[6px] rounded-[999px] shrink-0">
                <span className="font-bold leading-[1.2] text-[11px] sm:text-[12px] text-[#12b76a] tracking-[1.44px] uppercase whitespace-nowrap">
                  {activeRecord.status}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-[12px] w-full">
              <div className="bg-[rgba(255,255,255,0.03)] border border-[rgba(95,225,255,0.12)] flex flex-col gap-[4px] items-start p-3.5 sm:p-[16px] rounded-[14px]">
                <span className="font-bold leading-[1.2] text-[10px] text-[rgba(255,255,255,0.5)] tracking-[1.2px] uppercase">
                  Purity
                </span>
                <span className="font-extrabold leading-[1.15] text-[20px] sm:text-[22px] text-[#5fe1ff] tracking-[-0.22px]">
                  {activeRecord.purity}
                </span>
                <span className="font-normal leading-[1.5] text-[12px] text-[rgba(255,255,255,0.5)]">
                  {activeRecord.purityMethod}
                </span>
              </div>

              <div className="bg-[rgba(255,255,255,0.03)] border border-[rgba(95,225,255,0.12)] flex flex-col gap-[4px] items-start p-3.5 sm:p-[16px] rounded-[14px]">
                <span className="font-bold leading-[1.2] text-[10px] text-[rgba(255,255,255,0.5)] tracking-[1.2px] uppercase">
                  Identity
                </span>
                <span className="font-extrabold leading-[1.15] text-[20px] sm:text-[22px] text-[#5fe1ff] tracking-[-0.22px]">
                  {activeRecord.identity}
                </span>
                <span className="font-normal leading-[1.5] text-[12px] text-[rgba(255,255,255,0.5)]">
                  {activeRecord.identityMethod}
                </span>
              </div>

              <div className="bg-[rgba(255,255,255,0.03)] border border-[rgba(95,225,255,0.12)] flex flex-col gap-[4px] items-start p-3.5 sm:p-[16px] rounded-[14px]">
                <span className="font-bold leading-[1.2] text-[10px] text-[rgba(255,255,255,0.5)] tracking-[1.2px] uppercase">
                  Endotoxin
                </span>
                <span className="font-extrabold leading-[1.15] text-[20px] sm:text-[22px] text-[#5fe1ff] tracking-[-0.22px]">
                  {activeRecord.endotoxin}
                </span>
                <span className="font-normal leading-[1.5] text-[12px] text-[rgba(255,255,255,0.5)]">
                  {activeRecord.endotoxinMethod}
                </span>
              </div>

              <div className="bg-[rgba(255,255,255,0.03)] border border-[rgba(95,225,255,0.12)] flex flex-col gap-[4px] items-start p-3.5 sm:p-[16px] rounded-[14px]">
                <span className="font-bold leading-[1.2] text-[10px] text-[rgba(255,255,255,0.5)] tracking-[1.2px] uppercase">
                  Heavy metals
                </span>
                <span className="font-extrabold leading-[1.15] text-[20px] sm:text-[22px] text-[#5fe1ff] tracking-[-0.22px]">
                  {activeRecord.heavyMetals}
                </span>
                <span className="font-normal leading-[1.5] text-[12px] text-[rgba(255,255,255,0.5)]">
                  {activeRecord.heavyMetalsMethod}
                </span>
              </div>
            </div>

            <div className="w-full overflow-hidden">
              <img
                alt={`HPLC chromatogram for ${activeRecord.lot}`}
                className="block w-full h-auto max-h-[156px]"
                src={imgHplcChromatogram}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
