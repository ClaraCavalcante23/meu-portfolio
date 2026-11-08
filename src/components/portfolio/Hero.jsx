import { useEffect, useState } from "react";
import heroPortrait from "@/assets/hero-portrait-clara.png";
import { profile } from "./data";

function useTypewriter(text, speed = 120) {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    let i = 0;
    setTyped("");
    const timer = setInterval(() => {
      i += 1;
      setTyped(text.slice(0, i));
      if (i >= text.length) clearInterval(timer);
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);

  return typed;
}

export default function Hero() {
  const typed = useTypewriter(`${profile.name}.`);

  return (
    <section id="inicio" className="relative flex min-h-screen items-center overflow-hidden bg-ink pt-24">
      <div className="hero-diagonal absolute inset-0 bg-blush" aria-hidden="true" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2">
        <div>
          <p className="text-3xl text-foreground">Oi, eu sou</p>
          <h1 className="mt-2 min-h-[1.2em] text-5xl font-bold leading-tight text-foreground md:text-6xl">
            {typed}
            <span className="animate-blink ml-1 inline-block font-light text-blush">|</span>
          </h1>
          <p className="mt-2 text-3xl text-foreground">{profile.role}</p>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="shine animate-glow-pulse mt-10 flex h-24 w-full max-w-xl items-center justify-center rounded-full bg-blush text-3xl font-semibold tracking-[0.3em] text-blush-foreground transition-all duration-300 hover:scale-105 hover:bg-blush-deep hover:tracking-[0.45em] active:scale-95"
          >
            Linkedin
          </a>
        </div>

        <div className="flex justify-center md:justify-end">
          <img
            src={heroPortrait}
            alt={`Ilustração de ${profile.name}`}
            width={1024}
            height={1024}
            className="animate-float w-80 drop-shadow-2xl md:w-[26rem]"
          />
        </div>
      </div>
    </section>
  );
}
