import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { nav, site } from "~/lib/site";
import { Icon } from "./icons";
import { Logo } from "./logo";

// A plain bar at the top of every page; once the page scrolls under it, it gets a background and a hairline.
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The open menu covers the page, so the page should not scroll under it; Esc closes it.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        scrolled || open ? "border-border bg-bg" : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />

        <nav aria-label="Основне меню" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end
              className={({ isActive }) =>
                `text-[15px] font-medium transition-colors ${isActive ? "text-primary" : "text-text hover:text-primary"}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/contact/#booking" className="btn btn-primary hidden min-h-11 px-5 text-[15px] sm:inline-flex">
            Записатися
          </Link>
          <button
            type="button"
            aria-label={open ? "Закрити меню" : "Відкрити меню"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="grid size-11 place-items-center rounded-full md:hidden"
          >
            {/* Two bars that slide to the middle and cross into an X. */}
            <span className="relative block h-3 w-5" aria-hidden>
              <span
                className={`absolute left-0 top-0 h-0.5 w-5 rounded bg-current transition-transform duration-500 ease-out-soft ${
                  open ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-2.5 h-0.5 w-5 rounded bg-current transition-transform duration-500 ease-out-soft ${
                  open ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* The phone menu: big, plain links up top, the buttons at the bottom where the thumb is. It unrolls down from
          the bar like a blind and rolls back up; while closed it is inert, so it cannot be tabbed into. */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`absolute inset-x-0 top-full flex h-[calc(100dvh-4.5rem)] flex-col border-t border-border bg-bg px-5 transition-[clip-path,visibility] duration-500 ease-out-soft md:hidden ${
          open ? "visible [clip-path:inset(0_0_0_0)]" : "invisible [clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <nav aria-label="Мобільне меню" className="flex flex-col overflow-y-auto">
          {nav.map((item, i) => (
            <NavLink
              key={item.to}
              to={item.to}
              end
              style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
              className={({ isActive }) =>
                `flex items-center justify-between border-b border-border py-5 font-display text-3xl font-semibold transition-[opacity,transform] duration-500 ease-out-soft ${
                  open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                } ${isActive ? "text-primary" : ""}`
              }
            >
              {item.label}
              <Icon name="arrowRight" className="size-6 text-muted" />
            </NavLink>
          ))}
        </nav>
        <div
          style={{ transitionDelay: open ? "240ms" : "0ms" }}
          className={`mt-auto flex flex-col gap-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-6 transition-[opacity,transform] duration-500 ease-out-soft ${
            open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          }`}
        >
          <a href={site.links.community} target="_blank" rel="noopener" className="btn btn-ghost w-full">
            Приєднатися до спільноти <Icon name="arrowUpRight" className="arrow size-4" />
          </a>
          <Link to="/contact/#booking" className="btn btn-primary w-full">
            Записатися на консультацію
          </Link>
        </div>
      </div>
    </header>
  );
}
