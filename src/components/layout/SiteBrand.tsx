import Image from "next/image";
import Link from "next/link";

type SiteBrandVariant = "header" | "footer";

type SiteBrandProps = {
  variant: SiteBrandVariant;
  title: string;
  ariaLabel?: string;
  preload?: boolean;
  logoUrl?: string | null;
};

const brandStyles: Record<
  SiteBrandVariant,
  { link: string; logo: string; copy: string }
> = {
  header: {
    link: "brand",
    logo: "brand-logo",
    copy: "brand-copy",
  },
  footer: {
    link: "footer-brand",
    logo: "footer-brand-logo",
    copy: "footer-brand-copy",
  },
};

export function SiteBrand({
  variant,
  title,
  ariaLabel,
  preload = false,
  logoUrl,
}: SiteBrandProps) {
  const styles = brandStyles[variant];

  return (
    <Link className={styles.link} href="/" aria-label={ariaLabel}>
      <Image
        className={styles.logo}
        src={logoUrl || "/images/brand/logo-diskominfo.png"}
        alt=""
        width={56}
        height={56}
        preload={preload}
      />
      <span className={styles.copy}>
        <strong>{title}</strong>
        <small>Pemerintah Kabupaten Muara Enim</small>
      </span>
    </Link>
  );
}
