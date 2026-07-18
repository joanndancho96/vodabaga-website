import heroImg from "@/assets/hero.jpg";
import { CtaButton } from "./CtaButton";
import { Reveal } from "./Reveal";
import { GUEST_HUB_URL } from "@/lib/site";

const benefits = [
  {
    title: "Direct communication",
    text: "Talk straight to the people who run the house — no call centres, no middlemen.",
  },
  {
    title: "Best available rates",
    text: "Book with us directly and you'll always find our most generous rates.",
  },
  {
    title: "Personalised assistance",
    text: "A host who learns your preferences and shapes your stay around them.",
  },
  {
    title: "Local recommendations",
    text: "Insider tips on where to eat, swim and watch the sun go down.",
  },
  {
    title: "Flexible support",
    text: "Plans change — we make adjustments simple and stress-free.",
  },
];

export function WhyBookDirect() {
  return (
    <section id="reserve" className="relative overflow-hidden py-24 lg:py-32">
      <img
        src={heroImg}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-heading/80" />

      <div className="relative mx-auto max-w-5xl px-6 text-center lg:px-10">
        <Reveal>
          <p className="eyebrow text-accent">Why Book Direct</p>
          <h2 className="mt-4 text-4xl leading-[1.08] text-background sm:text-5xl md:text-6xl">
            The warmest welcome starts here
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-background/80">
            Booking direct with Voda Baga means a more personal stay from the
            very first message — better rates, real conversations and a host who
            genuinely cares.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-x-8 gap-y-8 text-left sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 80}>
              <div className="border-t border-background/25 pt-5">
                <div className="flex items-center gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-accent/60 text-accent">
                    <svg width="13" height="13" viewBox="0 0 15 15" fill="none">
                      <path
                        d="M2 8l4 4 7-9"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <h3 className="text-xl text-background">{b.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-background/70">
                  {b.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-14 flex flex-col items-center gap-4">
            <CtaButton href={GUEST_HUB_URL} size="lg">
              Book With Our Concierge
            </CtaButton>
            <p className="text-sm text-background/70">
              Best rates, guaranteed — only when you book direct.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
