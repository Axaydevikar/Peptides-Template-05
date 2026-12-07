import React, { useState } from 'react';
import { imgIconMail, imgEllipse } from '../assets';
import { Button } from './Button';

const FOOTER_COLUMNS = [
  {
    title: 'Shop',
    links: [
      { label: 'All products', href: '#shop' },
      { label: 'Bundles', href: '#bundles' },
      { label: 'Laboratory supplies', href: '#shop' },
      { label: 'COA library', href: '#coa' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'FAQ', href: '#faq' },
      { label: 'Shipping', href: '#faq' },
      { label: 'Track order', href: '#coa' },
      { label: 'Contact', href: '#footer' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#quality' },
      { label: 'Quality', href: '#quality' },
      { label: 'Rewards', href: '#stats' },
      { label: 'Terms', href: '#footer' },
    ],
  },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer id="footer" className="bg-[#030b1f] w-full">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-[120px] pt-14 sm:pt-[64px] lg:pt-[96px] pb-[40px] flex flex-col gap-12 sm:gap-[64px]">
        {/* Terminal Subscribe Box */}
        <div className="bg-[rgba(255,255,255,0.04)] border border-[rgba(95,225,255,0.35)] flex flex-col lg:flex-row lg:items-center justify-between gap-6 px-5 sm:px-[40px] py-6 sm:py-[36px] rounded-[20px] w-full">
          <div className="flex flex-col gap-[10px] items-start leading-[1.6]">
            <p className="font-semibold text-[16px] sm:text-[18px] text-[#5fe1ff]">
              {`> subscribe --lots --coa`}
            </p>
            <p className="font-normal text-[15px] sm:text-[16px] text-[rgba(255,255,255,0.7)]">
              Get notified when a new lot and its certificate go live.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.16)] focus-within:border-[#5fe1ff] transition-colors flex flex-col sm:flex-row gap-2 sm:gap-[12px] items-stretch sm:items-center p-2 sm:pl-[20px] sm:pr-[6px] sm:py-[6px] rounded-[12px] w-full lg:w-[440px] xl:w-[460px]"
          >
            <div className="flex items-center gap-3 flex-1 min-w-0 px-2.5 py-2 sm:p-0">
              <img alt="" className="block size-[18px] shrink-0" src={imgIconMail} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSubscribed(false);
                }}
                placeholder={subscribed ? 'Subscribed to lot alerts' : 'Your email address'}
                aria-label="Email address for lot alerts"
                className="flex-1 min-w-0 bg-transparent font-normal leading-[1.6] text-[15px] sm:text-[16px] text-white placeholder:text-[rgba(255,255,255,0.6)] focus:outline-none"
              />
            </div>
            <Button
              label={subscribed ? 'Joined' : 'Subscribe'}
              showArrow={false}
              type="submit"
              className="w-full sm:w-auto !py-3 sm:!py-[14px]"
            />
          </form>
        </div>

        {/* Main Footer Columns */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-12 w-full">
          <div className="flex flex-col gap-[20px] items-start w-full max-w-[340px]">
            <div className="min-h-[56px] sm:min-h-[64px] inline-flex items-center px-4 sm:px-5 py-2.5 sm:py-3 rounded-[14px] border border-dashed border-[rgba(95,225,255,0.45)] bg-[rgba(95,225,255,0.06)]">
              <span
                className="font-extrabold text-[22px] sm:text-[26px] tracking-[-0.03em] text-white whitespace-nowrap"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Your logo test
              </span>
            </div>

            <div className="bg-[rgba(18,183,106,0.14)] flex gap-[8px] items-center px-[14px] py-[8px] rounded-[14px] sm:rounded-[999px] max-w-full">
              <img alt="" className="block size-[8px] shrink-0" src={imgEllipse} />
              <span className="font-normal leading-[1.5] text-[13px] sm:text-[14px] text-[#12b76a]">
                Same-day dispatch when paid before 2 PM EST
              </span>
            </div>

            <a
              href="mailto:support@yourbrand.com"
              className="font-normal leading-[1.6] text-[15px] sm:text-[16px] text-[rgba(255,255,255,0.8)] hover:text-[#5fe1ff] transition-colors"
            >
              support@yourbrand.com
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 xl:gap-[64px] w-full lg:w-auto">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-[14px] items-start min-w-0 sm:w-[140px] xl:w-[160px]">
                <span className="font-bold leading-[1.2] text-[12px] text-[#5fe1ff] tracking-[1.44px] uppercase">
                  {col.title}
                </span>
                {col.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="font-normal leading-[1.6] text-[15px] sm:text-[16px] text-[rgba(255,255,255,0.65)] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[rgba(255,255,255,0.1)] flex flex-col sm:flex-row font-normal items-start sm:items-center justify-between gap-3 leading-[1.5] pt-[24px] text-[14px] text-[rgba(255,255,255,0.5)] w-full">
          <p>
            © 2026 Your Brand. For laboratory research use only. Not for human or veterinary use.
          </p>
          <a
            href="mailto:support@yourbrand.com"
            className="hover:text-white transition-colors shrink-0"
          >
            support@yourbrand.com
          </a>
        </div>
      </div>
    </footer>
  );
}
