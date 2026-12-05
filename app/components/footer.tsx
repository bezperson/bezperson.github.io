import { Link } from "react-router";
import { nav, site, socials } from "~/lib/site";
import { Icon } from "./icons";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-bg-2">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_0.7fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-muted">
              Анонімна група психологічної підтримки та індивідуальні консультації онлайн.
            </p>
            <div className="mt-7 flex gap-2.5 sm:gap-3">
              <a href={site.links.community} target="_blank" rel="noopener" className="btn btn-primary px-5 max-sm:flex-1 max-sm:px-3 max-sm:text-[15px]">
                <span className="sm:hidden">У спільноту</span>
                <span className="max-sm:hidden">Приєднатися до спільноти</span>
              </a>
              <Link to="/contact/#booking" className="btn btn-ghost px-5 max-sm:flex-1 max-sm:px-3 max-sm:text-[15px]">
                Записатися
              </Link>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-muted">Де нас знайти</p>
            <ul className="mt-4 space-y-3">
              {socials.map((item) => (
                <li key={item.href}>
                  <a href={item.href} target="_blank" rel="noopener" className="inline-flex min-h-7 items-center gap-3 transition-colors hover:text-primary">
                    <Icon name={item.icon} className="size-5 text-muted" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-muted">Сторінки</p>
            <ul className="mt-4 space-y-3">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="inline-flex min-h-7 items-center transition-colors hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex min-h-7 items-center transition-colors hover:text-primary">
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted">
          <p>
            {site.psychologist}, {site.role}
          </p>
          <p>© {new Date().getFullYear()} BezPerson. Усі права захищені.</p>
        </div>
      </div>
    </footer>
  );
}
