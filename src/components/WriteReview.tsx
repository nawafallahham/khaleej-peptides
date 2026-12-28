"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/constants";
import { CheckIcon, CloseIcon, StarIcon } from "./icons";
import Modal from "./Modal";

function buildReviewWhatsAppUrl(name: string, rating: number, text: string, productName?: string) {
  const lines = [
    "Hi Khaleej Peptides! I'd like to leave a review:",
    "",
    ...(productName ? [`Product: ${productName}`] : []),
    `Rating: ${rating}/5`,
    `Name: ${name.trim()}`,
    "",
    text.trim(),
  ];
  return whatsappLink(lines.join("\n"));
}

export default function WriteReview({ productId, productName }: { productId?: string; productName?: string }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [text, setText] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const canSubmit = name.trim().length > 0 && rating > 0 && text.trim().length > 0;

  function reset() {
    setName("");
    setRating(0);
    setHoverRating(0);
    setText("");
    setStatus("idle");
  }

  async function submit() {
    if (!canSubmit) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, rating, text, productId }),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  function close() {
    setOpen(false);
    reset();
  }

  return (
    <>
      <button onClick={() => setOpen(true)} className="btn-ghost">
        Write a review
      </button>

      {open && (
        <Modal
          label="Write a review"
          onClose={close}
          className="m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-md overflow-y-auto rounded-card bg-white p-6"
        >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">
                {productName ? `Review ${productName}` : "Write a review"}
              </h2>
              <button
                onClick={close}
                className="flex h-11 w-11 items-center justify-center rounded-full text-ink-soft hover:bg-blush"
                aria-label="Close"
              >
                <CloseIcon />
              </button>
            </div>

            {status === "sent" ? (
              <div className="py-4 text-center">
                <p>Thanks! Your review is in for a quick check before it goes live.</p>
                <button onClick={close} className="btn-ghost mt-4">
                  Close
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="mb-2 block font-semibold">
                    Your rating
                  </label>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => {
                      const value = i + 1;
                      const filled = value <= (hoverRating || rating);
                      return (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setRating(value)}
                          onMouseEnter={() => setHoverRating(value)}
                          onMouseLeave={() => setHoverRating(0)}
                          className={`p-1.5 ${filled ? "text-gold" : "text-line"}`}
                          aria-label={`${value} star${value > 1 ? "s" : ""}`}
                        >
                          <StarIcon width={26} height={26} />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="review-name" className="mb-1.5 block font-semibold">
                    Your name
                  </label>
                  <input
                    id="review-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ahmed"
                    className="input"
                  />
                </div>

                <div>
                  <label htmlFor="review-text" className="mb-1.5 block font-semibold">
                    Your review
                  </label>
                  <textarea
                    id="review-text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    rows={4}
                    placeholder="Tell us about your ordering experience..."
                    className="input resize-none"
                  />
                </div>

                <p className="text-sm text-ink-soft">
                  Reviews are checked before they&apos;re published on the site.
                </p>

                {status === "error" && (
                  <p className="text-sm font-medium text-alert">
                    Couldn&apos;t submit that —{" "}
                    <a
                      className="underline"
                      href={buildReviewWhatsAppUrl(name, rating, text, productName)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      send it to us on WhatsApp
                    </a>{" "}
                    instead.
                  </p>
                )}

                <button
                  onClick={submit}
                  disabled={!canSubmit || status === "sending"}
                  className="btn-primary flex w-full items-center justify-center gap-2 disabled:bg-line disabled:text-ink-soft"
                >
                  <CheckIcon width={18} height={18} />
                  {status === "sending" ? "Submitting…" : "Submit review"}
                </button>
              </div>
            )}
        </Modal>
      )}
    </>
  );
}
