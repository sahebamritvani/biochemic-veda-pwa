import React, { useState, useEffect } from 'react';

interface SaltImageProps {
  src: string;
  alt: string;
  formula?: string;
  saltNumber?: number;
  themeColor?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export const SaltImage: React.FC<SaltImageProps> = ({
  src,
  alt,
  formula,
  saltNumber,
  themeColor = '#004D40',
  className = 'w-full h-full object-contain',
  loading = 'eager',
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        className="w-full h-full rounded-xl flex flex-col items-center justify-center text-center p-2 border border-amber-500/25 select-none"
        style={{
          background: `radial-gradient(circle at 50% 40%, ${themeColor}22, transparent 70%)`,
        }}
        role="img"
        aria-label={alt}
      >
        {saltNumber !== undefined && (
          <span
            className="text-[11px] font-mono font-bold opacity-80"
            style={{ color: themeColor }}
          >
            #{saltNumber}
          </span>
        )}
        <span
          className="text-sm sm:text-base font-serif font-bold leading-tight mt-0.5"
          style={{ color: themeColor }}
        >
          {formula || alt.slice(0, 6)}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
