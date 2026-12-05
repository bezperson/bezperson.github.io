import { Link } from "react-router";
import type { Route } from "./+types/not-found";
import { site } from "~/lib/site";

export function meta({}: Route.MetaArgs) {
  return [{ title: `Сторінку не знайдено | ${site.name}` }, { name: "robots", content: "noindex" }];
}

// Even anonymously, there is nobody at this address.
export default function NotFound() {
  return (
    <section className="mx-auto grid min-h-[80dvh] max-w-6xl place-items-center px-5 pt-24 text-center sm:px-8">
      <div>
        <h1 className="display text-5xl sm:text-7xl">Тут нікого немає</h1>
        <p className="lead mx-auto mt-5 max-w-md">Такої сторінки не існує. Усі зустрічі на головній.</p>
        <Link to="/" className="btn btn-primary mt-9 max-sm:w-full">
          На головну
        </Link>
      </div>
    </section>
  );
}
