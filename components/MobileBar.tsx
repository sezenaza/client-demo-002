import { ArrowRight, Phone } from "lucide-react";
import { site } from "@/lib/site";

/** Persistent call / quote actions on small screens. */
export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-white/15 bg-navy-deep lg:hidden">
      <a
        href={site.phone.href}
        className="flex items-center justify-center gap-2 py-3.5 text-[13px] font-semibold text-white"
      >
        <Phone className="h-4 w-4 text-copper" aria-hidden="true" />
        Call now
      </a>
      <a
        href="#quote"
        className="flex items-center justify-center gap-2 border-l border-white/15 bg-copper py-3.5 text-[13px] font-semibold text-white"
      >
        Free quote
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}
