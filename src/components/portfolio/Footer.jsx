import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { profile } from "./data";

export default function Footer() {
  return (
    <footer className="bg-ink py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
        <div className="text-lg leading-snug text-foreground">
          <p>
            E-mail para contato:{" "}
            <a href={`mailto:${profile.email}`} className="text-blush hover:underline">
              {profile.email}
            </a>
          </p>
          <p>Feito por {profile.name}</p>
        </div>

        <div className="flex gap-6">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-16 w-16 items-center justify-center rounded-xl bg-tile text-4xl text-ink transition-colors hover:bg-blush"
          >
            <FaGithub />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-16 w-16 items-center justify-center rounded-xl bg-tile text-4xl text-ink transition-colors hover:bg-blush"
          >
            <FaLinkedinIn />
          </a>
        </div>
      </div>
    </footer>
  );
}
