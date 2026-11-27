import { useEffect, useState } from "react";
import { Languages, Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useSite } from "../context/SiteContext";

function Navbar() {
  const { language, theme, toggleLanguage, toggleTheme, t } = useSite();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
    { label: t.nav.about, href: "#about", id: "about" },
    { label: t.nav.skills, href: "#skills", id: "skills" },
    { label: t.nav.projects, href: "#projects", id: "projects" },
    { label: t.nav.experience, href: "#experience", id: "experience" },
    { label: t.nav.education, href: "#education", id: "education" },
    { label: t.nav.recognition, href: "#recognition", id: "recognition" },
    { label: t.nav.contact, href: "#contact", id: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const sectionIds = [
      "home",
      "about",
      "skills",
      "projects",
      "experience",
      "education",
      "recognition",
      "contact",
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const handleNavigation = () => {
    setIsMobileMenuOpen(false);
  };

  const toggleButtons = (
    <>
      <button
        type="button"
        onClick={toggleLanguage}
        aria-label="Toggle language"
        className="flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/60 px-3 py-2 text-xs font-semibold text-[var(--color-secondary)] transition-all duration-300 hover:border-violet-500/50 hover:text-[var(--color-primary)]"
      >
        <Languages size={14} strokeWidth={1.8} />
        {language.toUpperCase()}
      </button>

      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Toggle theme"
        className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-2 text-[var(--color-secondary)] transition-all duration-300 hover:border-violet-500/50 hover:text-[var(--color-primary)]"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.25 }}
            className="block"
          >
            {theme === "dark" ? (
              <Sun size={15} strokeWidth={1.8} />
            ) : (
              <Moon size={15} strokeWidth={1.8} />
            )}
          </motion.span>
        </AnimatePresence>
      </button>
    </>
  );

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full border-b transition-all duration-300 ${
        isScrolled
          ? "border-[var(--color-border)] bg-[var(--color-background)]/80 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Logo */}
        <a
          href="#home"
          onClick={handleNavigation}
          className="font-heading text-xl font-bold tracking-tight text-[var(--color-primary)]"
        >
          MNUR<span className="text-violet-500">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-5 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative py-1 text-sm font-medium transition-colors duration-300 ${
                activeSection === item.id
                  ? "text-[var(--color-primary)]"
                  : "text-[var(--color-secondary)] hover:text-[var(--color-primary)]"
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.span
                  layoutId="nav-underline"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute -bottom-0.5 left-0 right-0 h-px bg-gradient-to-r from-violet-500 to-cyan-400"
                />
              )}
            </a>
          ))}

          <div className="ml-1 flex items-center gap-2">{toggleButtons}</div>

          {/* CTA */}
          <a
            href="#contact"
            className="rounded-full border border-violet-500/60 bg-violet-500/10 px-5 py-2.5 text-sm font-medium text-violet-500 transition-all duration-300 hover:border-violet-400 hover:bg-violet-500 hover:text-white"
          >
            {t.nav.letsTalk}
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          {toggleButtons}

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((current) => !current)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            className="rounded-lg border border-transparent p-2 text-[var(--color-secondary)] transition-colors hover:border-[var(--color-border)] hover:bg-[var(--color-surface)] hover:text-[var(--color-primary)]"
          >
            {isMobileMenuOpen ? (
              <X size={24} strokeWidth={1.8} />
            ) : (
              <Menu size={24} strokeWidth={1.8} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-background)]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col px-6 py-6">
              <div className="flex flex-col">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={handleNavigation}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.2,
                      delay: index * 0.04,
                    }}
                    className={`flex items-center justify-between border-b border-[var(--color-border)] py-4 text-base font-medium transition-colors ${
                      activeSection === item.id
                        ? "text-violet-500"
                        : "text-[var(--color-secondary)] hover:text-[var(--color-primary)]"
                    }`}
                  >
                    {item.label}
                    {activeSection === item.id && (
                      <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400" />
                    )}
                  </motion.a>
                ))}
              </div>

              <a
                href="#contact"
                onClick={handleNavigation}
                className="mt-5 rounded-full bg-violet-500 px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-violet-400"
              >
                {t.nav.letsTalk}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;