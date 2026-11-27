import React, { useState } from 'react';
import { Building2 } from 'lucide-react';
import clsx from 'clsx';

interface ThemeImageProps {
  src: string;
  alt: string;
  fallbackTitle?: string;
  className?: string;
  imgClassName?: string;
  children?: React.ReactNode;
}

export function ThemeImage({
  src,
  alt,
  fallbackTitle,
  className,
  imgClassName,
  children,
}: ThemeImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={clsx('relative overflow-hidden bg-neutral-900', className)}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={clsx('w-full h-full object-cover', imgClassName)}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-neutral-300"
        >
          <Building2 className="w-8 h-8 text-[#E60000] mb-2" />
          {fallbackTitle && (
            <span className="text-xs font-medium tracking-wide text-neutral-200">
              {fallbackTitle}
            </span>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
