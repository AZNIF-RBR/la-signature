import Image from "next/image";
import Link from "next/link";

type BrandLogoProps = {
  href?: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  height?: number;
};

export function BrandLogo({
  href,
  priority = false,
  className = "",
  imageClassName = "",
  height = 48,
}: BrandLogoProps) {
  const logo = (
    <span className="relative inline-flex overflow-hidden rounded-sm">
      <Image
        src="/logo.png"
        alt="La Signature"
        width={277}
        height={98}
        priority={priority}
        sizes="(max-width: 640px) 180px, 277px"
        className={`h-auto w-auto max-w-full object-contain mix-blend-screen brightness-110 contrast-125 saturate-110 drop-shadow-[0_0_18px_rgba(242,212,138,0.14)] ${imageClassName}`}
        style={{ height }}
      />
    </span>
  );

  if (!href) {
    return <div className={className}>{logo}</div>;
  }

  return (
    <Link href={href} className={className} aria-label="La Signature">
      {logo}
    </Link>
  );
}
