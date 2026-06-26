import Image from 'next/image';
import Link from 'next/link';

interface LogoProps {
  className?: string;
}

export default function Logo({ className = '' }: LogoProps) {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`} aria-label="Kol2Koc - về trang chủ">
      <Image
        src="/logo/kol2koc-logo.svg"
        alt="Kol2Koc"
        width={116}
        height={77}
        priority
        className="h-8 w-auto"
      />
    </Link>
  );
}
