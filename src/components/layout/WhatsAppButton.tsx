import { SocialIcon } from "@/components/ui/SocialIcon";
import { siteConfig, whatsappHref } from "@/lib/data";

/**
 * Floating click-to-chat button, pinned bottom-right on every page.
 * `ScrollToTop` stacks directly above it, so the two must keep the same
 * right offset and size (h-12 w-12).
 *
 * The green is WhatsApp's darker click-to-chat shade rather than the logo's
 * #25D366: white on the logo green is under 2:1, while this clears the 3:1
 * WCAG asks of an icon.
 */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${siteConfig.shortName} on WhatsApp — ${siteConfig.phone}`}
      title="Chat with us on WhatsApp"
      className="fixed right-5 bottom-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-[#1da851] text-white shadow-lift transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#178c43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1da851] print:hidden"
    >
      <SocialIcon platform="WhatsApp" className="h-6 w-6" />
    </a>
  );
}
