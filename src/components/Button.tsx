import React from 'react';
import { imgArrow } from '../assets';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
  showArrow?: boolean;
  variant?: 'Primary' | 'Outline';
}

export function Button({
  className = '',
  label = 'Shop the catalogue',
  showArrow = true,
  variant = 'Primary',
  type = 'button',
  ...props
}: ButtonProps) {
  const isOutline = variant === 'Outline';

  return (
    <button
      type={type}
      className={`cursor-pointer inline-flex gap-[10px] items-center justify-center px-[26px] py-[16px] relative rounded-[999px] shrink-0 transition-all duration-200 active:scale-[0.98] ${
        isOutline
          ? 'border-[1.5px] border-[rgba(255,255,255,0.6)] border-solid bg-transparent hover:border-[#5fe1ff] hover:bg-[rgba(95,225,255,0.08)]'
          : 'drop-shadow-[0px_10px_12px_rgba(10,132,232,0.35)] hover:brightness-110'
      } ${className}`}
      style={
        !isOutline
          ? {
              backgroundImage:
                'linear-gradient(167.08218715606606deg, rgb(34, 176, 242) 0%, rgb(10, 132, 232) 50%, rgb(10, 92, 184) 100%)',
            }
          : undefined
      }
      {...props}
    >
      <span
        className="font-bold leading-[1.2] relative shrink-0 text-[15px] text-white whitespace-nowrap"
        style={{ fontVariationSettings: '"wdth" 100' }}
      >
        {label}
      </span>
      {showArrow && (
        <span className="relative shrink-0 size-[18px]">
          <img alt="" className="block size-[18px]" src={imgArrow} />
        </span>
      )}
    </button>
  );
}
