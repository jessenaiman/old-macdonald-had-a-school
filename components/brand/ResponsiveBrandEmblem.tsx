import Image from "next/image";
import { WEB_ASSETS } from "@/lib/assets";

type ResponsiveBrandEmblemProps = {
  className?: string;
  alt?: string;
  variant?: "responsive" | "card" | "detail";
};

export function ResponsiveBrandEmblem({
  className,
  alt = WEB_ASSETS["brand-emblem-nav-48"].alt,
  variant = "responsive",
}: ResponsiveBrandEmblemProps) {
  if (variant === "detail") {
    return (
      <Image
        alt={alt}
        className={className}
        height={512}
        sizes="(max-width: 639px) 160px, 512px"
        src={WEB_ASSETS["brand-emblem-detail-512"].publicPath}
        width={512}
      />
    );
  }

  if (variant === "card") {
    return (
      <Image
        alt={alt}
        className={className}
        height={128}
        sizes="128px"
        src={WEB_ASSETS["brand-emblem-card-128"].publicPath}
        width={128}
      />
    );
  }

  return (
    <Image
      alt={alt}
      className={className ?? "size-10 object-contain"}
      height={48}
      sizes="48px"
      src={WEB_ASSETS["brand-emblem-nav-48"].publicPath}
      width={48}
    />
  );
}
