import Image from "next/image";
import { cutout } from "@/lib/products";

/** The product itself, cut out of its photo. Pens lie on the diagonal so they fill a square tile. */
export function ProductCutout({
  src,
  alt,
  form,
  sizes,
  preload,
  className = "",
}: {
  src: string;
  alt: string;
  form: string;
  sizes?: string;
  preload?: boolean;
  className?: string;
}) {
  const vial = form === "vial";
  return (
    <Image
      src={cutout(src)}
      alt={alt}
      width={vial ? 162 : 688}
      height={vial ? 396 : 196}
      sizes={sizes}
      preload={preload}
      className={`drop-shadow-[0_14px_14px_rgb(11_23_48/0.28)] ${className}`}
    />
  );
}

/** Product on a light tile, the way it appears on cards, in the cart and in search. */
export function ProductPhoto({
  src,
  alt,
  form,
  sizes = "(min-width: 1024px) 25vw, 50vw",
  preload,
  className = "aspect-square",
}: {
  src?: string;
  alt: string;
  form: string;
  sizes?: string;
  /** set only for the image that is the page's largest paint */
  preload?: boolean;
  className?: string;
}) {
  return (
    <span className={`relative flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_38%,#ffffff,#e9edf3)] ${className}`}>
      {src && (
        <ProductCutout
          src={src}
          alt={alt}
          form={form}
          sizes={sizes}
          preload={preload}
          className={form === "vial" ? "h-[82%] w-auto" : "h-auto w-[104%] max-w-none -rotate-[33deg]"}
        />
      )}
    </span>
  );
}
