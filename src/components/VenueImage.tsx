import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface VenueImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
  priority?: boolean;
  fit?: 'cover' | 'contain';
  bgTone?: string;
}

export function VenueImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackTitle = 'Nikoms Event Centre',
  loading = 'lazy',
  priority = false,
  fit = 'cover',
  bgTone = 'bg-[#2B060F]',
}: VenueImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#3B0B16] via-[#5A0F22] to-[#23060C] text-[#FCF9F4] px-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center border border-[#D4AF62]/50 text-[#EAD39B]">
          <ImageIcon className="h-5 w-5" strokeWidth={1.5} />
        </div>
        <p className="font-serif text-xl tracking-tight text-[#FCF9F4]">{fallbackTitle}</p>
        <p className="mt-1 text-xs text-[#EAD39B]/80">Taylor Drive, Yaba, Lagos</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${bgTone} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : loading}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} ${imgClassName}`}
      />
    </div>
  );
}
