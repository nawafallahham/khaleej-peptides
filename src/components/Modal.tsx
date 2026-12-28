"use client";

import { useEffect, useRef } from "react";

/**
 * Native modal dialog: the browser handles focus trapping, Escape, and
 * returning focus to whatever opened it. Mount it to open, unmount to close.
 */
export default function Modal({
  label,
  onClose,
  className = "",
  children,
}: {
  label: string;
  /** leave out for a dialog that must be answered */
  onClose?: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const opener = document.activeElement as HTMLElement | null;
    if (!el.open) el.showModal();
    return () => {
      el.close();
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={`text-ink ${className}`}
      onKeyDown={(e) => {
        // Chrome lets a second Escape through onCancel, so stop it here too.
        if (e.key === "Escape") {
          e.preventDefault();
          onClose?.();
        }
      }}
      onCancel={(e) => {
        e.preventDefault();
        onClose?.();
      }}
      onMouseDown={(e) => {
        if (e.target === ref.current) onClose?.();
      }}
    >
      {children}
    </dialog>
  );
}
