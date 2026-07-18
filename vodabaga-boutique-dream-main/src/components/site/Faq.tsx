import { useState } from "react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const faqs = [
  {
    q: "How far is Voda Baga from Baga Beach?",
    a: "We are just a few minutes' walk from Baga Beach, tucked along a quiet stretch of Baga Beach Road — close to the coast, away from the crowds.",
  },
  {
    q: "What time is check-in and check-out?",
    a: "Check-in is from 2:00 pm and check-out is until 11:00 am. Early check-in and late check-out can often be arranged through your concierge, subject to availability.",
  },
  {
    q: "Is breakfast included?",
    a: "Yes. Every stay includes a slow breakfast served in the courtyard, with fresh fruit, coastal specialities and made-to-order dishes.",
  },
  {
    q: "Do you have a swimming pool and restaurant?",
    a: "We do — a palm-framed swimming pool, a rooftop retreat and a coastal restaurant drawing on the day's catch and Goan flavours.",
  },
  {
    q: "How do I make a reservation?",
    a: "Reservations are handled through our Guest Hub. Use any Book Your Stay button and our team will craft a stay around your dates.",
  },
  {
    q: "Is airport transfer available?",
    a: "Yes. Private transfers from Dabolim and Mopa airports can be arranged in advance through your personal concierge.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Good to know"
            align="center"
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-14 divide-y divide-border border-y border-border">
            {faqs.map((item, i) => {
              const isOpen = openIndex === i;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="font-serif text-xl text-heading sm:text-2xl">
                      {item.q}
                    </span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-accent/50 text-primary transition-transform duration-500 ${
                        isOpen ? "rotate-45 bg-accent/15" : ""
                      }`}
                      aria-hidden="true"
                    >
                      <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                        <path
                          d="M7.5 1v13M1 7.5h13"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>
                  <div
                    className="grid overflow-hidden transition-all duration-500 ease-out"
                    style={{
                      gridTemplateRows: isOpen ? "1fr" : "0fr",
                      opacity: isOpen ? 1 : 0,
                    }}
                  >
                    <div className="min-h-0">
                      <p className="pb-6 pr-14 text-base leading-relaxed text-muted-foreground">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
