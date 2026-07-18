import poolImg from "@/assets/pool.jpg";
import { Reveal } from "./Reveal";
import { CtaButton } from "./CtaButton";
import { GUEST_HUB_URL } from "@/lib/site";

const notes = [
  "Palm-shaded pool with cane loungers",
  "Lantern-lit terrace after sunset",
  "Fresh towels and poolside service all day",
];

export function Pool() {
  return (
    <section id="pool" className="bg-section py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <Reveal>
          <div className="overflow-hidden rounded-3xl shadow-card">
            <img
              src={poolImg}
              alt="Palm-framed swimming pool at Voda Baga glowing under lantern light at golden hour"
              width={1600}
              height={1200}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out hover:scale-105"
            />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="eyebrow">Swimming Pool</p>
          <h2 className="mt-4 text-4xl leading-[1.1] sm:text-5xl md:text-6xl">
            Still water, warm light
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            At the heart of the house is a quiet pool wrapped in palms and
            terracotta. Swim in the cool of the morning, drift through a slow
            afternoon, then watch the water turn gold as the lanterns come on.
          </p>
          <ul className="mt-8 space-y-4">
            {notes.map((item) => (
              <li key={item} className="flex items-start gap-3 text-foreground">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span className="text-base leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
          <CtaButton href={GUEST_HUB_URL} className="mt-9">
            Book Your Stay
          </CtaButton>
        </Reveal>
      </div>
    </section>
  );
}
