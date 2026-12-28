const NOTES = ["99%+ purity, third-party tested", "Dispatched in 24 hours across the UAE", "Pay by card on delivery", "Bigger sizes cost less per mg"];

/** The research-use notice stays pinned while the store notes move past it. */
export default function AnnouncementBar() {
  return (
    <div className="flex items-stretch bg-gold text-[0.8125rem] font-bold text-navy-deep">
      <p role="note" className="relative z-10 shrink-0 bg-white px-3 py-2 sm:px-5">
        Research use only<span className="hidden sm:inline">, not for human consumption</span>
      </p>
      <div className="min-w-0 flex-1 overflow-hidden">
        <div className="marquee">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
              {[...NOTES, ...NOTES].map((n, i) => (
                <li key={i} aria-hidden={i >= NOTES.length} className="whitespace-nowrap py-2 pl-12">{n}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
