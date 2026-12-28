"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";
import { DnaMark } from "./Logo";
import Modal from "./Modal";

const POLICY_PAGES = ["/terms", "/privacy-policy", "/compliance"];

export default function AgeGate() {
  const { verified, verify } = useStore();
  const pathname = usePathname();
  const [acknowledged, setAcknowledged] = useState(false);

  // The policies people are asked to accept have to be readable before accepting.
  if (verified || POLICY_PAGES.includes(pathname)) return null;

  return (
    <Modal
      label="Confirm your access"
      className="m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-lg overflow-y-auto rounded-card bg-white"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          verify();
        }}
        className="p-6 sm:p-9"
      >
        <DnaMark size={40} />
        <h2 className="h-section mt-4">Are you a qualified researcher aged 21 or over?</h2>
        <p className="mt-3 text-ink-soft">
          Everything we sell is for in vitro laboratory research only. It is not for human or animal use.
        </p>

        <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-control bg-wash p-4 text-[0.9375rem] leading-relaxed">
          <input
            type="checkbox"
            checked={acknowledged}
            onChange={(e) => setAcknowledged(e.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 accent-navy"
          />
          <span>
            I am at least 21, or the age of majority where I live if that is higher. I have read and agree to the{" "}
            <Policy href="/terms">Terms</Policy>, <Policy href="/privacy-policy">Privacy Notice</Policy> and{" "}
            <Policy href="/compliance">Research-Use-Only Policy</Policy>, including that I will not administer, ingest,
            inject, or otherwise introduce any product into the body of a human or animal.
          </span>
        </label>

        <div className="mt-6 grid gap-2 sm:grid-cols-[1fr_auto]">
          <button type="submit" disabled={!acknowledged} className="btn-primary disabled:bg-line disabled:text-ink-soft">
            Yes, enter the store
          </button>
          <a href="https://www.google.com" className="btn-ghost">No, leave</a>
        </div>
      </form>
    </Modal>
  );
}

function Policy({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} target="_blank" className="link">
      {children}
    </Link>
  );
}
