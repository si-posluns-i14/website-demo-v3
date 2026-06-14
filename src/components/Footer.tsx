import { footer } from "@/content.config";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-layout flex-wrap items-center justify-center gap-6 px-4 py-12 font-mono text-xs text-ink/60">
        {footer.links.map((l) => {
          const external = /^https?:/.test(l.href);
          return (
            <a
              key={l.label}
              href={l.href}
              className="hover:text-ink"
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {l.label}
            </a>
          );
        })}
      </div>
    </footer>
  );
}
