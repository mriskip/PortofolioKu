import type { Dictionary } from "@/lib/i18n";
import { profile } from "@/data/profile";

interface FooterProps {
  dict: Dictionary;
}

export function Footer({ dict }: FooterProps) {
  const year = 2026;

  return (
    <footer className="border-t border-border-subtle/70 bg-cream py-6">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <p className="font-mono text-xs text-ink-muted">
          &copy; {year} {profile.name}. {dict.footer.rights}{" "}
          <span className="text-orange" aria-hidden="true">
            &hearts;
          </span>
        </p>
      </div>
    </footer>
  );
}
