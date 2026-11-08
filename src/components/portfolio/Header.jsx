import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { navLinks, profile } from "./data";

const circleStyles = [
  "bg-blush text-blush-foreground",
  "bg-ink-raised text-blush border-2 border-blush",
  "bg-blush-deep text-blush-foreground",
];

function Logo() {
  return (
    <a href="#inicio" className="flex items-center" aria-label="Voltar ao início">
      {profile.initials.map((letter, i) => (
        <span
          key={i}
          className={`-ml-2 first:ml-0 flex h-14 w-14 items-center justify-center rounded-full font-serif text-2xl font-bold shadow-glow ${circleStyles[i]} ${i === 1 ? "translate-y-1" : ""}`}
        >
          {letter}
        </span>
      ))}
    </a>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex h-24 max-w-6xl items-center justify-between px-6">
        <Logo />

        <nav className="hidden md:block">
          <ul className="flex gap-10">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-lg font-semibold text-foreground transition-colors hover:text-blush"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className="text-3xl text-foreground md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menu"
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-border bg-ink md:hidden">
          <ul className="flex flex-col px-6 py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-lg font-semibold text-foreground hover:text-blush"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
