import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  aspectClassName?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  aspectClassName = 'aspect-video',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`w-full ${aspectClassName} bg-pale-blue dark:bg-[#142342] flex flex-col items-center justify-center gap-2 p-6 text-center`}
        role="img"
        aria-label={alt}
      >
        <ImageOff
          className="w-8 h-8 text-on-pale-blue dark:text-[#93C5FD]"
          aria-hidden="true"
        />
        <p className="font-headline text-label-lg text-heading dark:text-[#F8FAFC]">
          {fallbackTitle}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
