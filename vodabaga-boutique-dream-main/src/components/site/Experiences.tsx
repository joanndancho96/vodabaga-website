import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const experiences = [
  {
    title: "Sunset Dhow Sail",
    text: "Drift along the Arabian Sea on a private wooden boat as the sky ignites, glass of local feni in hand.",
  },
  {
    title: "Spice & Market Walk",
    text: "Wander the old markets with our chef, tasting your way through Goan spice, fruit and street classics.",
  },
  {
    title: "Old Goa Heritage",
    text: "A guided morning through Portuguese churches, quiet lanes and centuries of layered history.",
  },
  {
    title: "Backwater Kayaking",
    text: "Paddle glassy mangrove backwaters at dawn, spotting kingfishers before the coast wakes.",
  },
];

export function Experiences() {
  return (
    <section id="experiences" className="bg-section py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Explore Baga"
            title="Goa, curated by people who love it"
            intro="Every stay includes access to our concierge's little black book — a set of experiences designed to reveal the coast beyond the crowds."
          />
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {experiences.map((exp, i) => (
            <Reveal key={exp.title} delay={i * 90}>
              <article className="group flex h-full flex-col rounded-3xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:border-accent/60 hover:shadow-soft lg:p-10">
                <span className="font-serif text-2xl text-accent">
                  0{i + 1}
                </span>
                <h3 className="mt-4 text-2xl">{exp.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {exp.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
