import { Link } from 'react-router';

interface BrandLogoProps {
  to?: string;
  showSuffix?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BrandLogo({ to = '/', showSuffix = true, size = 'md', className = '' }: BrandLogoProps) {
  const iconSizeClass = size === 'sm' ? 'h-9 w-9' : size === 'md' ? 'h-12 w-12' : 'h-14 w-14';
  const textSizeClass = size === 'sm' ? 'text-xl' : size === 'md' ? 'text-4xl' : 'text-[2.15rem]';

  const content = (
    <span className={`inline-flex items-center gap-1.5 md:gap-2 ${className}`}>
      <img
        src="/rabbitt-ai-logo.webp"
        alt="Rabbitt AI logo"
        width={632}
        height={600}
        className={`${iconSizeClass} shrink-0 object-contain`}
        loading="eager"
        decoding="async"
      />

      <span
        className={`${textSizeClass} leading-none font-bold tracking-tight bg-gradient-to-r from-[#9FD8FF] via-[#5FAEFF] to-[#0062FF] light:from-[#050e21] light:via-[#1d4ed8] light:to-[#3b82f6] bg-clip-text text-transparent`}
        translate="no"
      >
        Rabbitt{showSuffix ? ' AI' : ''}
      </span>
    </span>
  );

  return (
    <Link
      to={to}
      className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] focus-visible:outline-offset-2 rounded-md"
      aria-label="Rabbitt AI home"
    >
      {content}
    </Link>
  );
}
