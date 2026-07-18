import heroImg from "@/assets/hero.jpg";
import { CtaButton } from "./CtaButton";
import { Reveal } from "./Reveal";
import { GUEST_HUB_URL } from "@/lib/site";

export function Reserve() {
  return (
    <section id="reserve" className="relative overflow-hidden py-24 lg:py-32">
      <img
        src={heroImg}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-heading/75" />

      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-10">
        <Reveal>
          <p className="eyebrow text-accent">Book Direct</p>
          <h2 className="mt-4 text-4xl leading-[1.08] text-background sm:text-5xl md:text-6xl">
            Book direct, stay for more
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-background/80">
            Tell us your dates and we'll craft a stay around you. Suites from
            ₹15,000 per night, with breakfast and a warm welcome included.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <form
            className="mx-auto mt-12 grid max-w-3xl gap-4 rounded-3xl bg-background/95 p-5 text-left shadow-card backdrop-blur sm:grid-cols-2 lg:grid-cols-4 lg:p-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Check in
              </span>
              <input
                type="date"
                className="rounded-xl border border-border bg-card px-4 py-3 text-sm text-heading outline-none focus:border-primary"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Check out
              </span>
              <input
                type="date"
                className="rounded-xl border border-border bg-card px-4 py-3 text-sm text-heading outline-none focus:border-primary"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Guests
              </span>
              <select className="rounded-xl border border-border bg-card px-4 py-3 text-sm text-heading outline-none focus:border-primary">
                <option>1 guest</option>
                <option>2 guests</option>
                <option>3 guests</option>
                <option>4 guests</option>
              </select>
            </label>
            <div className="flex items-end">
              <a
                href={GUEST_HUB_URL}
                className="w-full rounded-full bg-primary px-6 py-3 text-center text-sm font-medium tracking-wide text-primary-foreground shadow-soft transition-all duration-500 ease-out hover:-translate-y-0.5 hover:bg-[oklch(0.42_0.085_35)] hover:ring-1 hover:ring-accent/60"
              >
                Check availability
              </a>
            </div>

          </form>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-8 text-sm text-background/70">
            Prefer to talk?{" "}
            <a href="tel:+918000000000" className="text-accent underline-offset-4 hover:underline">
              +91 800 000 0000
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
