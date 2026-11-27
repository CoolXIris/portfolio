import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import SectionBackground from "../components/SectionBackground";
import { useSite } from "../context/SiteContext";

const EMAIL = "mnursyahputra0@gmail.com";

function Contact() {
  const { t } = useSite();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (e.g. insecure context) — ignore silently.
    }
  };

  return (
    <section
      id="contact"
      className="theme-background theme-primary relative overflow-hidden border-t border-[var(--color-border)] py-24 sm:py-28 lg:py-32"
    >
      <SectionBackground variant="contact" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          {/* Availability badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-500">
            <span className="relative flex h-2 w-2">
              <span className="absolute h-2 w-2 animate-pulse-ring rounded-full bg-emerald-400" />
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {t.contact.availability}
          </div>

          <p className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-violet-500">
            <span className="h-px w-8 bg-gradient-to-r from-violet-500 to-cyan-400" />
            {t.contact.eyebrow}
            <span className="h-px w-8 bg-gradient-to-r from-cyan-400 to-violet-500" />
          </p>

          <h2 className="mx-auto mt-8 max-w-4xl font-heading text-5xl font-bold leading-[1.05] tracking-tight text-[var(--color-primary)] sm:text-6xl lg:text-8xl">
            {t.contact.titleFirst}
            <br />
            <span className="animated-gradient-text bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              {t.contact.titleSecond}
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-xl text-base leading-8 text-[var(--color-secondary)] sm:text-lg">
            {t.contact.description}
          </p>

          {/* Email CTA */}
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <motion.a
              href={`mailto:${EMAIL}`}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-violet-500 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-violet-500/30"
            >
              <Mail size={17} />
              {t.contact.emailMe}
              <ArrowUpRight size={16} />
            </motion.a>

            <motion.button
              type="button"
              onClick={handleCopy}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/60 px-6 py-3.5 text-sm font-semibold text-[var(--color-secondary)] transition-colors duration-300 hover:border-violet-500/50 hover:text-[var(--color-primary)]"
            >
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.7 }}
                    className="flex items-center gap-2 text-emerald-500"
                  >
                    <Check size={16} />
                    {t.contact.copied}
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.7 }}
                    className="flex items-center gap-2"
                  >
                    <Copy size={16} />
                    {t.contact.copy}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </motion.div>

        {/* Contact Links */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto mt-20 max-w-4xl border-y border-[var(--color-border)]"
        >
          <a
            href={`mailto:${EMAIL}`}
            className="group flex items-center justify-between py-6"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-2.5 text-[var(--color-secondary)] transition-all duration-300 group-hover:scale-110 group-hover:border-violet-500/30 group-hover:text-violet-400">
                <Mail size={18} strokeWidth={1.7} />
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-muted)]">
                  Email
                </p>
                <p className="mt-1 text-sm text-[var(--color-secondary)] transition-colors duration-300 group-hover:text-[var(--color-primary)]">
                  {EMAIL}
                </p>
              </div>
            </div>

            <ArrowUpRight
              size={17}
              className="text-[var(--color-muted)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-400"
            />
          </a>
        </motion.div>

        {/* CV */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-10 flex justify-center"
        >
          <a
            href={import.meta.env.BASE_URL + "CV_Nur.pdf"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)] transition-colors duration-300 hover:text-[var(--color-primary)]"
          >
            <Download size={15} />
            {t.contact.downloadCv}
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;