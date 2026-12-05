import { useEffect } from "react";
import { useLocation } from "react-router";

// Google Analytics 4, switched on by one build setting: VITE_GA_ID, the measurement ID (G-XXXXXXXXXX).
// Without it, or with anything that does not look like an ID, the site loads no analytics code at all.
// On GitHub it comes from the repository variable GA_ID (see .github/workflows/deploy.yml).
const raw: string | undefined =
  import.meta.env?.VITE_GA_ID ?? (typeof process !== "undefined" ? process.env.VITE_GA_ID : undefined);
export const gaId = /^G-[A-Z0-9]{4,}$/.test(raw?.trim() ?? "") ? raw!.trim() : "";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// The tags for <head>. Page views are not sent from here but by usePageViews, so that moving between pages
// inside the app (which never reloads) counts too, and the first page is not counted twice.
export function AnalyticsTags() {
  if (!gaId) return null;
  const setup =
    "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;" +
    `gtag('js',new Date());gtag('config','${gaId}',{send_page_view:false});`;
  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
      <script dangerouslySetInnerHTML={{ __html: setup }} />
    </>
  );
}

// One page_view for every page the visitor lands on or moves to (the hash alone does not count as a new page).
export function usePageViews() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    if (!gaId || !window.gtag) return;
    window.gtag("event", "page_view", {
      page_location: window.location.origin + pathname + search,
      page_path: pathname + search,
      page_title: document.title,
    });
  }, [pathname, search]);
}
