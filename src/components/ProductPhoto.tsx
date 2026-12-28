import Image from "next/image";

/**
 * Product photo in a fixed-shape frame. Pens are shot wide and vials square, so
 * the photo's edges fade into matching marble instead of cropping the product:
 * a plain tone above and below pens, a blurred copy either side of vials.
 */
export function ProductPhoto({
  src,
  alt,
  form,
  sizes = "(min-width: 1024px) 25vw, 50vw",
  preload,
  className = "aspect-[4/3]",
}: {
  src?: string;
  alt: string;
  form: string;
  sizes?: string;
  /** set only for the image that is the page's largest paint */
  preload?: boolean;
  className?: string;
}) {
  const vial = form === "vial";
  return (
    <span className={`relative flex items-center justify-center overflow-hidden ${vial ? "bg-marble" : "bg-linear-to-b from-[#e6e1df] to-[#dfd8d5]"} ${className}`}>
      {src && (
        <>
          {vial && (
            <Image
              src={src}
              alt=""
              aria-hidden
              width={64}
              height={64}
              className="absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)] max-w-none object-cover blur-xl"
            />
          )}
          <Image
            src={src}
            alt={alt}
            width={762}
            height={vial ? 762 : 335}
            sizes={sizes}
            preload={preload}
            className={`relative ${
              vial
                ? "h-full w-auto [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]"
                : "h-auto w-full [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)]"
            }`}
          />
        </>
      )}
    </span>
  );
}
