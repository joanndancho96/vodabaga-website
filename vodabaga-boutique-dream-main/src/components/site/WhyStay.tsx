import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const reasons = [
  {
    title: "Minutes from Baga Beach",
    text: "A short, unhurried walk to the sand — close to the energy of the coast, yet tucked away in calm.",
  },
  {
    title: "Rooftop Retreat",
    text: "Sunset views, soft seating and sea breeze on a private rooftop made for slow evenings.",
  },
  {
    title: "Swimming Pool",
    text: "A serene pool framed by palms and terracotta, with cane loungers and lantern light after dark.",
  },
  {
    title: "Coastal Restaurant",
    text: "Goan flavours and the day's catch, served slowly through long, golden evenings.",
  },
  {
    title: "Personalised Concierge",
    text: "One host who knows your name and quietly arranges everything, from sails to spice walks.",
  },
  {
    title: "Warm Boutique Design",
    text: "Lime-washed walls, natural textures and considered detail in every corner of the house.",
  },
];

export function WhyStay() {
  return (
    <section
      id="why"
      className="palm-texture relative overflow-hidden bg-background py-24 lg:py-32"
    >
      <div className="palm-texture-layer absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Why Stay With Us"
            title="Every reason to slow down"
            intro="Voda Baga blends modern elegance with warm Goan hospitality — the comforts of a boutique hotel with the ease of your own coastal home."
            align="center"
          />
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 80}>
              <article className="group flex h-full flex-col rounded-3xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:border-accent/60 hover:shadow-soft lg:p-9">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-accent/15 font-serif text-lg text-primary transition-colors duration-500 group-hover:bg-accent/25">
                  0{i + 1}
                </span>
                <h3 className="mt-6 text-2xl">{r.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {r.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
