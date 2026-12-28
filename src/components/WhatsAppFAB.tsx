import { whatsappLink } from "@/lib/constants";
import { WhatsAppIcon } from "./icons";

export default function WhatsAppFAB() {
  return (
    <a
      href={whatsappLink("Hi Khaleej Peptides! I have a question.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="wa-fab fixed right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_18px_-4px_rgb(13_24_45/0.45)] transition-[bottom] duration-200 sm:right-6"
    >
      <WhatsAppIcon width={30} height={30} />
    </a>
  );
}
