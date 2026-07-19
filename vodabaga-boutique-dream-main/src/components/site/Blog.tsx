import locationImg from "@/assets/location.jpg";
import courtyardImg from "@/assets/courtyard.jpg";
import heroImg from "@/assets/hero.jpg";
import diningImg from "@/assets/dining.jpg";
import poolImg from "@/assets/pool.jpg";
import spaImg from "@/assets/spa.jpg";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const articles = [
  {
    title: "Best Things To Do in Baga",
    excerpt:
      "From sunrise on the sand to late-night shacks — a local's guide to the very best of Baga.",
    category: "Guide",
    read: "6 min read",
    image: heroImg,
    featured: true,
  },
  {
    title: "Hidden Gems Around Goa",
    excerpt: "Quiet chapels, secret beaches and cafés only the regulars know.",
    category: "Discover",
    read: "5 min read",
    image: courtyardImg,
  },
  {
    title: "Where to Watch the Sunset",
    excerpt: "Our favourite spots to catch the sky turning gold over the sea.",
    category: "Moments",
    read: "4 min read",
    image: locationImg,
  },
  {
    title: "A Weekend Guide to Goa",
    excerpt: "Two perfect days, thoughtfully planned from morning to midnight.",
    category: "Itinerary",
    read: "7 min read",
    image: diningImg,
  },
  {
    title: "Best Beaches Near Voda",
    excerpt: "The shores worth the short drive, ranked by mood and moment.",
    category: "Beaches",
    read: "5 min read",
    image: poolImg,
  },
  {
    title: "Family Guide to North Goa",
    excerpt: "Gentle beaches, easy days and experiences the whole family will love.",
    category: "Family",
    read: "6 min read",
    image: spaImg,
  },
];

export function Blog() {
  const [featured, ...rest] = articles;

  return (
    <section id="blog" className="bg-section py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="The Voda Journal"
            title="Stories from the coast"
            intro="Travel notes, local secrets and slow-living inspiration to help you fall for Goa before you even arrive."
          />
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="group relative h-full min-h-[26rem] overflow-hidden rounded-3xl shadow-soft">
              <img
                src={featured.image}
                alt={featured.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-heading/90 via-heading/35 to-transparent" />
              <div className="relative flex h-full flex-col justify-end p-8 lg:p-10">
                <span className="w-fit rounded-full bg-accent/90 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-heading">
                  {featured.category}
                </span>
                <h3 className="mt-4 max-w-lg text-3xl text-background sm:text-4xl">
                  {featured.title}
                </h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-background/85">
                  {featured.excerpt}
                </p>
                <span className="story-link mt-5 w-fit text-sm font-medium text-accent">
                  Read the story · {featured.read}
                </span>
              </div>
            </article>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2">
            {rest.map((a, i) => (
              <Reveal key={a.title} delay={i * 70}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
                  <div className="relative aspect-16/10 overflow-hidden">
                    <img
                      src={a.image}
                      alt={a.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-widest text-primary">
                      <span>{a.category}</span>
                      <span className="h-1 w-1 rounded-full bg-accent" />
                      <span>{a.read}</span>
                    </div>
                    <h3 className="mt-3 text-xl">{a.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {a.excerpt}
                    </p>
                    <span className="story-link mt-4 w-fit text-sm font-medium text-primary">
                      Read more
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Export it as BlogSection too so the app doesn't break
export { Blog as BlogSection };s