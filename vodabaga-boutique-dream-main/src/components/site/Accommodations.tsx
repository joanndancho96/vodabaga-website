import suiteImg from "@/assets/suite.jpg";
import courtyardImg from "@/assets/courtyard.jpg";
import spaImg from "@/assets/spa.jpg";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { CtaButton } from "./CtaButton";
import { GUEST_HUB_URL } from "@/lib/site";

const suites = [
  {
    name: "Garden Suite",
    image: courtyardImg,
    size: "45 m²",
    guests: "2 guests",
    description:
      "A serene ground-floor retreat opening onto the private courtyard, with an outdoor rain shower framed by palms.",
  },
  {
    name: "Pool Villa",
    image: suiteImg,
    size: "68 m²",
    guests: "2–3 guests",
    description:
      "Our signature villa with a plunge pool, cane-work headboard and a shaded verandah made for slow mornings.",
  },
  {
    name: "Sea Loft",
    image: spaImg,
    size: "55 m²",
    guests: "2 guests",
    description:
      "An upper-level sanctuary with soft sea breezes, a deep soaking tub and a lounge that catches the evening light.",
  },
];

export function Accommodations() {
  return (
    <section id="rooms" className="bg-section py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Stay at Voda"
            title="Rooms that feel like your own villa"
            intro="A handful of individually styled suites, each with natural textures, curated art and a private outdoor moment of its own."
          />
        </Reveal>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {suites.map((suite, i) => (
            <Reveal key={suite.name} delay={i * 110}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
                <div className="relative aspect-4/5 overflow-hidden">
                  <img
                    src={suite.image}
                    alt={`${suite.name} at Voda Baga`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-widest text-primary">
                    <span>{suite.size}</span>
                    <span className="h-1 w-1 rounded-full bg-accent" />
                    <span>{suite.guests}</span>
                  </div>
                  <h3 className="mt-3 text-2xl">{suite.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {suite.description}
                  </p>
                  <CtaButton
                    href={GUEST_HUB_URL}
                    variant="outline"
                    className="mt-6 w-full"
                  >
                    View Rooms &amp; Availability
                  </CtaButton>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
