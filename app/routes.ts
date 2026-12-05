import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("consultations", "routes/consultations.tsx"),
  route("contact", "routes/contact.tsx"),
  // The link preview card is only a page while it is being photographed (npm run og); it never ships.
  ...(process.env.OG_CARD ? [route("og", "routes/og.tsx")] : []),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
