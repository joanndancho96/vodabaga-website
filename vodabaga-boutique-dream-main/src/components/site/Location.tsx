import locationImg from "@/assets/location.jpg";
import { Reveal } from "./Reveal";
import { CtaButton } from "./CtaButton";
import { GUEST_HUB_URL } from "@/lib/site";

const distances = [
  { place: "Baga Beach", time: "2 min walk" },
  { place: "Anjuna Flea Market", time: "15 min drive" },
  { place: "Fort Aguada", time: "25 min drive" },
  { place: "Dabolim Airport", time: "60 min drive" },
];

export function Location() {
  return (
    <section id="location" className="bg-background py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <Reveal>
          <div className="overflow-hidden rounded-3xl shadow-card">
            <img
              src={locationImg}
              alt="Golden sunset over Baga Beach with palms near Voda Baga, Goa"
              width={1408}
              height={1008}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="eyebrow">Location</p>
          <h2 className="mt-4 text-4xl leading-[1.1] sm:text-5xl md:text-6xl">
            Moments from the sand, worlds from the noise
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Tucked along Baga Beach Road in North Goa, Voda Baga puts the best of
            the coast within reach while keeping its calm intact — the shore is a
            short barefoot walk away.
          </p>

          <dl className="mt-10 divide-y divide-border border-y border-border">
            {distances.map((d) => (
              <div key={d.place} className="flex items-center justify-between py-4">
                <dt className="text-base font-medium text-heading">{d.place}</dt>
                <dd className="text-sm font-medium tracking-wide text-primary">
                  {d.time}
                </dd>
              </div>
            ))}
          </dl>

          <CtaButton href={GUEST_HUB_URL} className="mt-10">
            Start planning
          </CtaButton>

        </Reveal>
      </div>
    </section>
  );
}
