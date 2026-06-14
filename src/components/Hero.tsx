import { hero } from "@/content.config";

export default function Hero() {
  return (
    <header className="mx-auto flex max-w-layout flex-col items-center px-4 py-32 text-center">
      <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
        {hero.titleLead}
        <em>{hero.titleEm1}</em> <em>{hero.titleEm2}</em>
        {hero.titleTail}
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-ink/60">{hero.subtitle}</p>
      <a
        href={hero.cta.href}
        className="mt-10 rounded-md bg-accent px-6 py-3 text-sm font-medium text-ink transition-opacity hover:opacity-90"
      >
        {hero.cta.label}
      </a>
    </header>
  );
}
