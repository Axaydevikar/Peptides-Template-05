import React, { useState } from 'react';
import {
  imgEllipse1,
  imgIconBarcode1,
  imgIconCheck3,
  imgIconBag,
} from '../assets';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onVerifyLot: (lot: string) => void;
}

const NAV_ITEMS = [
  { label: 'Shop', href: '#shop' },
  { label: 'COA Library', href: '#coa' },
  { label: 'Bundles', href: '#bundles' },
  { label: 'Rewards', href: '#stats' },
  { label: 'About', href: '#quality' },
  { label: 'Contact', href: '#footer' },
];

export function Header({ cartCount, onOpenCart, onVerifyLot }: HeaderProps) {
  const [lotInput, setLotInput] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetLot = lotInput.trim() || 'NXP-RETA-02';
    onVerifyLot(targetLot);
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-[#030b1f] w-full relative z-30">
      {/* Live lot ticker */}
      <div className="bg-[#06132e] w-full">
        <div className="max-w-[1440px] mx-auto flex flex-wrap gap-x-4 sm:gap-x-[28px] gap-y-1 min-h-[36px] items-center px-4 sm:px-6 lg:px-12 xl:px-[72px] py-1.5">
          <div className="flex gap-[8px] items-center shrink-0">
            <div className="relative shrink-0 size-[8px]">
              <div className="absolute inset-[-100%]">
                <img alt="" className="block max-w-none size-[24px]" src={imgEllipse1} />
              </div>
            </div>
            <span
              className="font-bold leading-[1.2] text-[11px] sm:text-[12px] text-[#12b76a] tracking-[1.44px] uppercase whitespace-nowrap"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              LIVE LOT DATA
            </span>
          </div>
          <span className="font-medium leading-[1.5] text-[12px] sm:text-[13px] text-[rgba(95,225,255,0.85)] whitespace-nowrap">
            NXP-RETA-02 · HPLC 99.63%
          </span>
          <span className="hidden sm:inline font-medium leading-[1.5] text-[13px] text-[rgba(95,225,255,0.85)] whitespace-nowrap">
            Endotoxin USP &lt;85&gt; · PASS
          </span>
          <span className="hidden md:inline font-medium leading-[1.5] text-[13px] text-[rgba(95,225,255,0.85)] whitespace-nowrap">
            Heavy metals USP &lt;233&gt; · PASS
          </span>
          <span className="hidden lg:inline font-medium leading-[1.5] text-[13px] text-[rgba(95,225,255,0.85)] whitespace-nowrap">
            Updated Sep 26, 2026
          </span>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-[rgba(95,225,255,0.12)] w-full">
        <div className="max-w-[1440px] mx-auto flex h-[72px] sm:h-[84px] items-center justify-between px-4 sm:px-6 lg:px-12 xl:px-[72px] gap-3 sm:gap-4">
          <div className="flex gap-5 xl:gap-[48px] items-center min-w-0">
            <a
              href="#"
              aria-label="Your logo test Home"
              className="h-[44px] sm:h-[51.14px] flex items-center shrink-0 px-3 sm:px-3.5 rounded-[10px] border border-dashed border-[rgba(95,225,255,0.45)] bg-[rgba(95,225,255,0.06)] hover:border-[#5fe1ff] transition-colors"
            >
              <span
                className="font-extrabold text-[15px] sm:text-[18px] tracking-[-0.03em] text-white whitespace-nowrap"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Your logo test
              </span>
            </a>
            <nav className="hidden lg:flex gap-5 xl:gap-[28px] items-center shrink-0">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="font-semibold leading-[1.2] text-[14px] xl:text-[15px] text-[rgba(255,255,255,0.72)] hover:text-[#5fe1ff] transition-colors whitespace-nowrap"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex gap-2.5 sm:gap-[12px] items-center shrink-0">
            <form
              onSubmit={handleSubmit}
              className="hidden sm:flex bg-[rgba(255,255,255,0.04)] border border-[rgba(95,225,255,0.35)] focus-within:border-[#5fe1ff] gap-[8px] h-[44px] items-center pl-[14px] pr-[6px] rounded-[10px] w-[200px] md:w-[230px] lg:w-[205px] xl:w-[250px] transition-colors"
            >
              <div className="relative shrink-0 size-[16px]">
                <img alt="" className="block size-[16px]" src={imgIconBarcode1} />
              </div>
              <input
                type="text"
                value={lotInput}
                onChange={(e) => setLotInput(e.target.value)}
                placeholder="Verify lot no."
                aria-label="Verify lot number"
                className="flex-1 min-w-0 bg-transparent text-[14px] text-white placeholder:text-[rgba(255,255,255,0.55)] focus:outline-none leading-[1.5]"
              />
              <button
                type="submit"
                aria-label="Verify lot"
                className="cursor-pointer bg-[#5fe1ff] hover:brightness-110 transition flex h-[32px] items-center justify-center rounded-[7px] shrink-0 w-[34px]"
              >
                <img alt="" className="block size-[16px]" src={imgIconCheck3} />
              </button>
            </form>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className="cursor-pointer bg-[rgba(255,255,255,0.06)] hover:bg-[rgba(255,255,255,0.12)] transition flex items-center justify-center relative rounded-[10px] shrink-0 size-[44px]"
            >
              <img alt="" className="block size-[20px]" src={imgIconBag} />
              {cartCount > 0 && (
                <span className="absolute bg-[#5fe1ff] flex items-center justify-center left-[30px] rounded-[999px] size-[18px] top-[-4px]">
                  <span className="font-bold leading-[1.2] text-[10px] text-[#030b1f] tracking-[0.2px] uppercase whitespace-nowrap">
                    {cartCount}
                  </span>
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden cursor-pointer bg-[rgba(255,255,255,0.06)] hover:bg-[rgba(255,255,255,0.12)] border border-[rgba(95,225,255,0.2)] transition flex flex-col items-center justify-center gap-[5px] rounded-[10px] shrink-0 size-[44px]"
            >
              <span
                className={`block h-[2px] w-[18px] bg-white rounded-full transition-transform duration-200 ${
                  mobileMenuOpen ? 'translate-y-[7px] rotate-45' : ''
                }`}
              />
              <span
                className={`block h-[2px] w-[18px] bg-white rounded-full transition-opacity duration-200 ${
                  mobileMenuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block h-[2px] w-[18px] bg-white rounded-full transition-transform duration-200 ${
                  mobileMenuOpen ? '-translate-y-[7px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#06132e] border-b border-[rgba(95,225,255,0.18)] px-4 sm:px-6 py-5 flex flex-col gap-4">
          <form
            onSubmit={handleSubmit}
            className="sm:hidden flex bg-[rgba(255,255,255,0.04)] border border-[rgba(95,225,255,0.35)] focus-within:border-[#5fe1ff] gap-[8px] h-[44px] items-center pl-[14px] pr-[6px] rounded-[10px] w-full transition-colors"
          >
            <div className="relative shrink-0 size-[16px]">
              <img alt="" className="block size-[16px]" src={imgIconBarcode1} />
            </div>
            <input
              type="text"
              value={lotInput}
              onChange={(e) => setLotInput(e.target.value)}
              placeholder="Verify lot no."
              aria-label="Verify lot number"
              className="flex-1 min-w-0 bg-transparent text-[14px] text-white placeholder:text-[rgba(255,255,255,0.55)] focus:outline-none leading-[1.5]"
            />
            <button
              type="submit"
              aria-label="Verify lot"
              className="cursor-pointer bg-[#5fe1ff] hover:brightness-110 transition flex h-[32px] items-center justify-center rounded-[7px] shrink-0 w-[34px]"
            >
              <img alt="" className="block size-[16px]" src={imgIconCheck3} />
            </button>
          </form>

          <nav className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-semibold leading-[1.2] text-[15px] text-[rgba(255,255,255,0.82)] hover:text-[#5fe1ff] hover:bg-[rgba(95,225,255,0.08)] px-3 py-2.5 rounded-[10px] transition-colors"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
