import { useEffect, useState } from "react";
import heroImg from "@/assets/hero.jpg";
import logo from "@/assets/logo.png";

/**
 * Cinematic arrival curtain (~1.5s).
 * A very dark warm-brown screen; the Voda logo fades in while a blurred
 * full-screen image of the hotel gradually resolves behind it, then the
 * whole curtain lifts to reveal the hero. Respects reduced-motion.
 */
export function ArrivalExperience() {
  const [phase, setPhase] = useState<"in" | "lifting" | "done">("in");

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      setPhase("done");
      return;
    }

    document.body.style.overflow = "hidden";
    const lift = window.setTimeout(() => setPhase("lifting"), 1500);
    const finish = window.setTimeout(() => {
      setPhase("done");
      document.body.style.overflow = "";
    }, 2400);

    return () => {
      window.clearTimeout(lift);
      window.clearTimeout(finish);
      document.body.style.overflow = "";
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden transition-opacity duration-[900ms] ease-out ${
        phase === "lifting" ? "opacity-0" : "opacity-100"
      }`}
      style={{ backgroundColor: "#2E1B16" }}
    >
      {/* Blurred hotel image gradually resolving behind the logo */}
      <img
        src={heroImg}
        alt=""
        className="arrival-image absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 45%, transparent 0%, #2E1B16 78%)",
        }}
      />

      {/* Logo fading gently into place */}
      <div className="arrival-logo relative flex flex-col items-center px-8">
        <img
          src={logo}
          alt="Voda Baga"
          width={1088}
          height={624}
          className="w-56 max-w-[70vw] rounded-2xl shadow-[0_30px_90px_-30px_rgba(0,0,0,0.7)] sm:w-72"
        />
      </div>
    </div>
  );
}
