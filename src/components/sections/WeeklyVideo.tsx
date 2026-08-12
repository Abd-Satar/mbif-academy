import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { siteConfig, socialLinks } from "@/lib/data";

/** Looked up rather than hard-coded so the URLs live in one place. */
function linkFor(platform: string) {
  return socialLinks.find((s) => s.platform === platform);
}

const channels = [
  {
    platform: "Facebook",
    eyebrow: "Full video",
    title: "The weekly lesson",
    body: "The founder records a new video each week and posts it to the Foundation's Facebook page. Free to watch, and open to everyone.",
    action: "Watch on Facebook",
  },
  {
    platform: "TikTok",
    eyebrow: "Short recap",
    title: "The week in brief",
    body: "A short recap of the same lesson goes up on TikTok, for anyone who wants the substance of it without sitting through the full video.",
    action: "Watch the recap",
  },
];

/**
 * A permanently dark band, so it separates the two light sections around it
 * without needing to join the surface/raised alternation.
 */
export function WeeklyVideo() {
  return (
    <section className="relative isolate overflow-hidden bg-deep py-16 text-cream-50 sm:py-24 lg:py-28">
      <div
        className="bg-geometric pointer-events-none absolute inset-0 -z-10 opacity-[0.09]"
        aria-hidden="true"
      />

      <Container>
        <SectionHeading
          eyebrow="Every week"
          title="A new lesson from the founder, every week"
          description={`${siteConfig.founder} records a lesson each week and shares it publicly — the full video on Facebook, and a short recap on TikTok.`}
          tone="light"
          className="mb-10 sm:mb-14"
        />

        <Stagger className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {channels.map((channel) => {
            const link = linkFor(channel.platform);
            // Renders nothing rather than a dead card if the account is
            // ever removed from `socialLinks`.
            if (!link) return null;

            return (
              <StaggerItem key={channel.platform} className="h-full">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  // Names the destination, since "Watch on Facebook" alone is
                  // ambiguous when links are listed out of context.
                  aria-label={`${channel.action} — ${siteConfig.shortName} on ${channel.platform}, ${link.handle} (opens in a new tab)`}
                  className="group flex h-full flex-col rounded-3xl border border-white/12 bg-white/[0.06] p-7 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-cream-400/50 hover:bg-white/[0.11]"
                >
                  <span className="mb-5 flex items-center gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-cream-400/15 text-cream-300 transition-transform duration-500 group-hover:scale-110">
                      <SocialIcon platform={channel.platform} className="h-5 w-5" />
                    </span>
                    <span className="text-[0.68rem] font-bold tracking-[0.14em] text-cream-400 uppercase">
                      {channel.eyebrow}
                    </span>
                  </span>

                  <h3 className="font-display text-xl font-bold text-white">
                    {channel.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-cream-100/75">
                    {channel.body}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-2 border-t border-white/12 pt-5 text-sm font-semibold text-cream-300">
                    {channel.action}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </a>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
