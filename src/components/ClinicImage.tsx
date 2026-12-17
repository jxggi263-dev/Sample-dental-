import {useState} from 'react';

interface ClinicImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ClinicImage({src, alt, fallbackTitle, className = ''}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-teal-50/40 p-6 text-center text-slate-600 ${className}`}
      >
        <svg
          className="mb-3 h-8 w-8 text-teal-800/60"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 4.5c-2.2 0-3.7 1.3-5.2 1.3C4.8 5.8 3.5 7 3.5 9.2c0 3.7 2 8.8 3.8 10.6.7.7 1.5.4 1.9-.6l1.1-3.4c.3-.9 1.1-1.3 1.7-1.3s1.4.4 1.7 1.3l1.1 3.4c.4 1 1.2 1.3 1.9.6 1.8-1.8 3.8-6.9 3.8-10.6 0-2.2-1.3-3.4-3.3-3.4-1.5 0-3-1.3-5.2-1.3Z"
          />
        </svg>
        <span className="font-display text-sm font-medium text-slate-800">{fallbackTitle}</span>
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
