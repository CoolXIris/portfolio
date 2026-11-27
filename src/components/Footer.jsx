import { ArrowUp } from "lucide-react";
import { useSite } from "../context/SiteContext";

function Footer() {
  const { t } = useSite();

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)]/60">
      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <a
              href="#home"
              className="font-heading text-lg font-bold tracking-tight text-[var(--color-primary)]"
            >
              MNUR<span className="text-violet-500">.</span>
            </a>

            <p className="mt-1 text-xs text-[var(--color-muted)]">
              Muhammad Nur Syahputra — {t.hero.eyebrow}
            </p>
          </div>

          <a
            href="#home"
            className="group flex w-fit items-center gap-2 text-xs font-medium text-[var(--color-muted)] transition-colors duration-300 hover:text-[var(--color-primary)]"
          >
            {t.footer.backToTop}
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-border)] transition-all duration-300 group-hover:border-violet-500/50 group-hover:bg-violet-500/10">
              <ArrowUp
                size={14}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </span>
          </a>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[var(--color-border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-[var(--color-muted)]">
            © 2026 Muhammad Nur Syahputra. {t.footer.rights}
          </p>

          <p className="text-[11px] text-[var(--color-muted)]">
            {t.footer.builtWith}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;