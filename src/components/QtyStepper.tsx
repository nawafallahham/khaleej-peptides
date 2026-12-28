import { MinusIcon, PlusIcon } from "./icons";

export default function QtyStepper({
  qty,
  onChange,
  label,
  min = 1,
  large = false,
}: {
  qty: number;
  onChange: (qty: number) => void;
  label: string;
  min?: number;
  large?: boolean;
}) {
  const btn = `flex items-center justify-center rounded-control hover:bg-wash disabled:text-[#aab4c5] ${large ? "h-12 w-12" : "h-10 w-10"}`;
  return (
    <div role="group" aria-label={`Quantity, ${label}`} className="flex w-fit items-center rounded-control border border-[#c3cad6]">
      <button type="button" className={btn} onClick={() => onChange(qty - 1)} disabled={qty <= min} aria-label="One less">
        <MinusIcon width={16} height={16} />
      </button>
      <span className="w-8 text-center font-semibold" aria-live="polite">{qty}</span>
      <button type="button" className={btn} onClick={() => onChange(qty + 1)} disabled={qty >= 99} aria-label="One more">
        <PlusIcon width={16} height={16} />
      </button>
    </div>
  );
}
