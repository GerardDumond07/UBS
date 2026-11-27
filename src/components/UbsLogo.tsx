import React from 'react';
import clsx from 'clsx';

interface UbsLogoProps {
  inverted?: boolean;
  className?: string;
}

export function UbsLogo({ inverted = false, className }: UbsLogoProps) {
  return (
    <span className={clsx('inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none', className)}>
      <span className="inline-flex items-center gap-1" aria-hidden="true">
        <span
          className={clsx(
            'w-[5px] h-5 -skew-x-12 transition-colors duration-150',
            inverted ? 'bg-white' : 'bg-[#111317] group-hover:bg-[#E60000]'
          )}
        />
        <span
          className={clsx(
            'w-[5px] h-5 -skew-x-12 transition-colors duration-150',
            inverted ? 'bg-white' : 'bg-[#111317] group-hover:bg-[#E60000]'
          )}
        />
        <span
          className={clsx(
            'w-[5px] h-5 -skew-x-12 transition-colors duration-150',
            inverted ? 'bg-[#E60000]' : 'bg-[#E60000]'
          )}
        />
      </span>
      <span
        className={clsx(
          'font-display font-bold text-xl tracking-tight transition-colors duration-150',
          inverted ? 'text-white' : 'text-[#111317] group-hover:text-[#E60000]'
        )}
      >
        UBS
      </span>
    </span>
  );
}
