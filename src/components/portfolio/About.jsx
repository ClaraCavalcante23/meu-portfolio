import aboutCharacter from "@/assets/about-character-clara.png";
import { aboutParagraphs, profile } from "./data";

export default function About() {
  return (
    <section id="sobre-mim" className="bg-ink-soft py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[2fr_3fr]">
        <img
          src={aboutCharacter}
          alt={`Personagem de ${profile.name} com notebook e celular`}
          width={1024}
          height={1024}
          loading="lazy"
          className="mx-auto w-72 md:w-full"
        />

        <div>
          <h2 className="font-pixel text-5xl text-foreground md:text-6xl">Sobre mim</h2>
          {aboutParagraphs.map((text, i) => (
            <p key={i} className="mt-6 indent-10 text-xl leading-relaxed text-foreground/90">
              {text}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
