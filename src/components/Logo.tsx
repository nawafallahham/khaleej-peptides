import Image from "next/image";

/** Gold eagle on its own. Decorative, so hidden from screen readers. */
export function DnaMark({ size = 30, className = "" }: { size?: number; className?: string }) {
  return (
    <Image
      src="/khaleej-eagle.png"
      alt=""
      width={167}
      height={93}
      unoptimized
      className={className}
      style={{ height: size, width: "auto" }}
    />
  );
}

/** Horizontal lockup for navy backgrounds: the eagle beside the real wordmark. */
export function LogoOnNavy() {
  return (
    <span className="flex items-center gap-2">
      <DnaMark size={30} />
      <Image
        src="/khaleej-wordmark-light.png"
        alt="Khaleej Peptides"
        width={280}
        height={64}
        unoptimized
        className="h-[27px] w-auto max-[359px]:h-[21px] sm:h-[30px]"
      />
    </span>
  );
}
