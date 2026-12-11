
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import LabStatus from "./LabStatus.jsx";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Client Work", href: "#client-work" },
  { label: "Skills", href: "#skills" },
  { label: "Book", href: "#book" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

function ThemeButton({ theme, onToggleTheme }) {
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={onToggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      className="theme-toggle flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 hover:bg-gold/10"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
          transition={{ duration: 0.2 }}
          className="flex"
        >
          {isDark ? (
            <Sun size={19} />
          ) : (
            <Moon size={19} />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export default function Navbar({
  theme = "dark",
  onToggleTheme,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.2, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-500 ${
        scrolled
          ? "bg-black/85 backdrop-blur-md border-line/70 py-3"
          : "bg-transparent border-transparent py-5"
      }`}
    >
      <nav className="container-px flex items-center justify-between">
        <a
          href="#home"
          className="font-display text-xl md:text-2xl tracking-wide text-offwhite"
        >
          R.PRITHIVIRAJ
        </a>

        {/* Desktop navigation */}
        <ul className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className={`text-[13px] tracking-[0.14em] transition-colors duration-300 hover:text-amber-400 ${
                  activeSection === item.href.slice(1)
                    ? "text-amber-400"
                    : "text-gray-300"
                }`}
              >
                {item.label.toUpperCase()}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop actions */}
        <div className="hidden lg:flex items-center gap-5">
          <LabStatus online />

          <ThemeButton
            theme={theme}
            onToggleTheme={onToggleTheme}
          />
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-3 lg:hidden">
          <ThemeButton
            theme={theme}
            onToggleTheme={onToggleTheme}
          />

          <button
            className="relative z-50 flex h-9 w-9 flex-col items-center justify-center gap-[6px]"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <motion.span
              animate={
                open
                  ? { rotate: 45, y: 7 }
                  : { rotate: 0, y: 0 }
              }
              className="block h-px w-6 bg-offwhite"
            />

            <motion.span
              animate={
                open
                  ? { opacity: 0 }
                  : { opacity: 1 }
              }
              className="block h-px w-6 bg-offwhite"
            />

            <motion.span
              animate={
                open
                  ? { rotate: -45, y: -7 }
                  : { rotate: 0, y: 0 }
              }
              className="block h-px w-6 bg-offwhite"
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mobile-menu fixed inset-0 top-0 z-40 flex flex-col items-center justify-center gap-7 backdrop-blur-lg lg:hidden"
          >
            {navItems.map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * index }}
                className={`text-2xl font-display tracking-wide transition-colors hover:text-amber-400 ${
                  activeSection === item.href.slice(1)
                    ? "text-amber-400"
                    : "text-gray-300"
                }`}
              >
                {item.label}
              </motion.a>
            ))}

            <div className="mt-4">
              <LabStatus online />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
