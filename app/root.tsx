import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import type { Route } from "./+types/root";
import "./app.css";
import { Footer } from "./components/footer";
import { Header } from "./components/header";
import { AnalyticsTags, usePageViews } from "./lib/analytics";

// Addresses of the old static site. GitHub Pages serves 404.html for the ones that no longer exist (and the home
// page for /index.html), so this runs before the app starts and swaps the address for the new one.
const legacyScript = `(function(){var m={"/index.html":"/","/consultations.html":"/consultations/","/contact.html":"/contact/"},p=location.pathname,t=m[p];if(!t)return;if(p==="/index.html")history.replaceState(null,"",t+location.search+location.hash);else location.replace(t+location.search+location.hash)})()`;

// The two faces the first screen is set in, fetched with the page instead of after the CSS has been read.
import fixelDisplay from "./fonts/FixelDisplay-SemiBold.woff2?url";
import fixelText from "./fonts/FixelText-Regular.woff2?url";

export const links: Route.LinksFunction = () => [
  { rel: "preload", href: fixelDisplay, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  { rel: "preload", href: fixelText, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
  { rel: "manifest", href: "/site.webmanifest" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#faf7f2" />
        <script dangerouslySetInnerHTML={{ __html: legacyScript }} />
        <Meta />
        <Links />
        <AnalyticsTags />
      </head>
      <body id="top" className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-surface focus:px-5 focus:py-3">
          Перейти до змісту
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  usePageViews();
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Щось пішло не так";
  let details = "Сталася неочікувана помилка. Спробуйте оновити сторінку.";

  if (isRouteErrorResponse(error) && error.status === 404) {
    message = "404";
    details = "Такої сторінки немає.";
  } else if (import.meta.env.DEV && error instanceof Error) {
    details = error.message;
  }

  return (
    <section className="mx-auto max-w-5xl px-5 pb-24 pt-40 sm:px-8">
      <h1 className="display text-7xl">{message}</h1>
      <p className="lead mt-4">{details}</p>
    </section>
  );
}
