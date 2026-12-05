import type { Route } from "./+types/contact";
import { Booking } from "~/components/booking";
import { Icon } from "~/components/icons";
import { Reveal } from "~/components/reveal";
import { pageMeta } from "~/lib/meta";
import { site } from "~/lib/site";

export function meta({}: Route.MetaArgs) {
  return pageMeta({
    title: "Контакти та запис на консультацію | БезПерсон",
    description: "Запис на онлайн-консультацію до психолога Рімми Петруні: оберіть вільний час у календарі або напишіть у Telegram, Instagram чи на email.",
    path: "/contact/",
    image: "/og-contact.png",
    imageAlt: "Запис на онлайн-консультацію до психолога Рімми Петруні",
    crumbs: [{ name: "Контакти", path: "/contact/" }],
    pageType: "ContactPage",
  });
}

const channels = [
  { href: site.links.telegram, icon: "telegram", label: "Telegram", hint: "@bezperson" },
  { href: site.links.instagramDm, icon: "instagram", label: "Instagram", hint: "@bezperson.space" },
  { href: `mailto:${site.email}`, icon: "mail", label: "Email", hint: site.email },
] as const;

export default function Contact() {
  return (
    <>
      <section>
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-32 sm:px-8 sm:pt-40">
          <h1 className="display rise text-[clamp(2.75rem,6vw,4.6rem)]" style={{ "--i": 1 } as React.CSSProperties}>
            Зв'язатися <em>зі мною</em>
          </h1>
          <p className="lead rise mt-6 max-w-xl" style={{ "--i": 2 } as React.CSSProperties}>
            Оберіть вільний час у календарі або просто напишіть мені, і ми домовимося про зустріч.
          </p>
        </div>
      </section>

      <section id="booking" className="scroll-mt-16 bg-bg-2">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Booking />
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-5 pt-24 sm:px-8 sm:pt-28">
        <Reveal>
          <div className="grid items-end gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <h2 className="display text-4xl sm:text-5xl">
                Маєте запитання <em>перед записом?</em>
              </h2>
              <p className="lead mt-6 max-w-md">
                Хочете спершу щось уточнити або не впевнені, з чого почати? Напишіть мені, я відповім особисто.
              </p>
            </div>
            <ul className="grid gap-3">
              {channels.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    target={channel.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener"
                    className="card group flex items-center gap-5 p-5 transition-colors duration-200 hover:border-primary"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary-soft text-primary">
                      <Icon name={channel.icon} className="size-6" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-semibold">Написати в {channel.label}</span>
                      <span className="block truncate text-sm text-muted">{channel.hint}</span>
                    </span>
                    <Icon name="arrowUpRight" className="size-5 shrink-0 text-muted transition-colors group-hover:text-primary" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>
    </>
  );
}
