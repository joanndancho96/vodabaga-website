import spaImg from "@/assets/spa.jpg";
import { Reveal } from "./Reveal";
import { CtaButton } from "./CtaButton";

const rituals = [
  { name: "Abhyanga", detail: "Warm-oil Ayurvedic massage" },
  { name: "Sea Salt Glow", detail: "Coastal exfoliation ritual" },
  { name: "Sunrise Yoga", detail: "Daily practice by the pool" },
  { name: "Sound Bath", detail: "Evening deep-rest session" },
];

export function Wellness() {
  return (
    <section id="wellness" className="relative overflow-hidden bg-heading py-24 text-background lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <Reveal>
          <div className="overflow-hidden rounded-3xl shadow-card">
            <img
              src={spaImg}
              alt="Serene spa treatment room with stone bath and tropical garden view at Voda Baga"
              width={1200}
              height={1408}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="eyebrow text-accent">Wellness</p>
          <h2 className="mt-4 text-4xl leading-[1.1] text-background sm:text-5xl md:text-6xl">
            Rituals to soften the pace
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-background/75">
            Our garden spa pairs age-old Ayurvedic practice with the quiet of the
            tropics. Treatments are tailored to you and delivered by hands that
            have practiced them for years.
          </p>

          <div className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {rituals.map((r) => (
              <div key={r.name} className="border-t border-background/20 pt-4">
                <p className="font-serif text-2xl text-background">{r.name}</p>
                <p className="mt-1 text-sm text-background/65">{r.detail}</p>
              </div>
            ))}
          </div>

          <CtaButton href="#reserve" variant="ghost" className="mt-10">
            Plan your ritual
          </CtaButton>
        </Reveal>
      </div>
    </section>
  );
}
