"use client";

import {
  EMIRATES,
  PAYMENT_METHODS,
  type CheckoutDetails,
  type CheckoutErrors,
} from "@/lib/checkout";

/**
 * Delivery + payment details captured before handing the order to WhatsApp.
 * Controlled by the cart drawer, which owns the state and validation.
 */
export default function CheckoutForm({
  details,
  errors,
  onChange,
}: {
  details: CheckoutDetails;
  errors: CheckoutErrors;
  onChange: (patch: Partial<CheckoutDetails>) => void;
}) {
  const err = (field: keyof CheckoutDetails) =>
    errors[field] ? (
      <p id={`co-${field}-error`} className="mt-1.5 text-sm font-medium text-alert">
        {errors[field]}
      </p>
    ) : null;

  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="co-name" className="mb-1.5 block text-[0.9375rem] font-semibold">
          Full name
        </label>
        <input
          id="co-name"
          type="text"
          autoComplete="name"
          value={details.name}
          onChange={(e) => onChange({ name: e.target.value })}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "co-name-error" : undefined}
          className="input"
          placeholder="e.g. Ahmed Al Mansoori"
        />
        {err("name")}
      </div>

      <div>
        <label htmlFor="co-emirate" className="mb-1.5 block text-[0.9375rem] font-semibold">
          Emirate
        </label>
        <select
          id="co-emirate"
          value={details.emirate}
          onChange={(e) => onChange({ emirate: e.target.value })}
          aria-invalid={Boolean(errors.emirate)}
          aria-describedby={errors.emirate ? "co-emirate-error" : undefined}
          className="input"
        >
          <option value="">Select an emirate…</option>
          {EMIRATES.map((em) => (
            <option key={em} value={em}>
              {em}
            </option>
          ))}
        </select>
        {err("emirate")}
      </div>

      <div>
        <label htmlFor="co-address" className="mb-1.5 block text-[0.9375rem] font-semibold">
          Delivery address
        </label>
        <textarea
          id="co-address"
          rows={3}
          autoComplete="street-address"
          value={details.address}
          onChange={(e) => onChange({ address: e.target.value })}
          aria-invalid={Boolean(errors.address)}
          aria-describedby={errors.address ? "co-address-error" : undefined}
          className="input resize-none"
          placeholder="Building / villa, street, area, any landmark"
        />
        {err("address")}
      </div>

      <fieldset>
        <legend className="mb-2 block text-[0.9375rem] font-semibold">Payment method</legend>
        <div className="space-y-2">
          {PAYMENT_METHODS.map((p, i) => {
            const active = details.payment === p.value;
            return (
              <label
                key={p.value}
                className={`flex cursor-pointer items-start gap-3 rounded-card border p-3.5 transition-colors ${
                  active
                    ? "border-navy bg-wash"
                    : "border-line hover:border-navy"
                }`}
              >
                <input
                  id={i === 0 ? "co-payment" : undefined}
                  type="radio"
                  name="payment"
                  value={p.value}
                  checked={active}
                  onChange={() => onChange({ payment: p.value })}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-navy"
                />
                <span>
                  <span className="block font-semibold">{p.value}</span>
                  <span className="mt-0.5 block text-sm text-ink-soft">
                    {p.hint}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
        {err("payment")}
      </fieldset>

      <p className="text-sm text-ink-soft">
        These details are added to the WhatsApp message you send us — they are not
        stored on our servers. This browser remembers them for your next order.
      </p>
    </div>
  );
}
