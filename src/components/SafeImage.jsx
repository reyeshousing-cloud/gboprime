import { useState } from 'react';
import { Building2 } from 'lucide-react';

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'GBO Prime Construction',
  loading = 'lazy',
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#071B42] via-[#0A2455] to-[#10326E] text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-9 h-9 text-[#F8B900] mb-3" />
        <span className="font-display font-semibold text-sm tracking-wide text-white/95">
          {fallbackTitle}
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
}
