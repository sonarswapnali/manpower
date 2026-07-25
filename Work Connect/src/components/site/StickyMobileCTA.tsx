import { Phone, MessageCircle } from "lucide-react";

export function StickyMobileCTA() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 pointer-events-none">
      <div className="mx-3 mb-3 grid grid-cols-2 gap-2 rounded-2xl glass shadow-[0_16px_40px_-16px_rgba(15,23,42,0.35)] p-2 pointer-events-auto">
        <a
          href="tel:+919999999999"
          className="flex items-center justify-center gap-2 h-12 rounded-xl btn-primary-grad font-bold text-sm"
        >
          <Phone className="h-4 w-4" /> Call Now
        </a>
        <a
          href="https://wa.me/919999999999"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 h-12 rounded-xl font-bold text-sm text-white"
          style={{ background: "linear-gradient(135deg,#22C55E,#16A34A)" }}
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
      </div>
    </div>
  );
}
