import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const stories = [
  {
    quote:
      "The most quietly beautiful place we have stayed in India. We came for a weekend and left already planning our return.",
    name: "Ananya & Rohan",
    from: "Mumbai",
  },
  {
    quote:
      "It feels less like a hotel and more like a friend's exquisite home by the sea. The staff anticipate everything.",
    name: "Claire M.",
    from: "London",
  },
  {
    quote:
      "Every detail is considered — the light, the linen, the food. Twelve suites means it never feels anything but personal.",
    name: "Devika S.",
    from: "Bengaluru",
  },
];

export function Testimonials() {
  return (
    <section id="stories" className="bg-section py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Guest Reviews"
            title="Stays that stay with you"
            align="center"
          />
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {stories.map((s, i) => (
            <Reveal key={s.name} delay={i * 110}>
              <figure className="flex h-full flex-col rounded-3xl bg-card p-8 shadow-soft lg:p-10">
                <span className="font-serif text-5xl leading-none text-accent">“</span>
                <blockquote className="mt-2 flex-1 text-lg leading-relaxed text-foreground">
                  {s.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-5">
                  <p className="font-serif text-xl text-heading">{s.name}</p>
                  <p className="text-sm text-muted-foreground">{s.from}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
