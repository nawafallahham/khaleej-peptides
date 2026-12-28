const NOTES = [
  "Third-party tested to 99% purity or higher",
  "Dispatched within 24 hours across the UAE",
  "Sealed cold-chain packaging",
  "Order on WhatsApp, pay by card on delivery",
];

/** The research-use notice stays pinned while the store notes move past it. */
export default function AnnouncementBar() {
  return (
    <div className="flex items-stretch bg-gold text-[0.8125rem] font-semibold text-navy-deep">
      <p role="note" className="relative z-10 shrink-0 bg-navy-deep px-3 py-2 text-white sm:px-5">
        Research use only
        <span className="hidden sm:inline">, not for human consumption</span>
      </p>
      <div className="min-w-0 flex-1 overflow-hidden">
        <div className="marquee">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
              {[...NOTES, ...NOTES].map((n, i) => (
                <li
                  key={i}
                  aria-hidden={i >= NOTES.length}
                  className="flex items-center whitespace-nowrap py-2 pl-8 before:mr-8 before:h-1 before:w-1 before:rounded-full before:bg-navy-deep"
                >
                  {n}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
