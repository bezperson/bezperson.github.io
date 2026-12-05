import type { Route } from "./+types/home";
import { AskForm } from "~/components/ask-form";
import { Icon } from "~/components/icons";
import { NextMeeting } from "~/components/next-meeting";
import { Reveal } from "~/components/reveal";
import { Schedule } from "~/components/schedule";
import { SectionHeading } from "~/components/section-heading";
import { pageMeta, serviceSchema } from "~/lib/meta";
import { disclaimer, formats, group, howItWorks, rules, site } from "~/lib/site";

export function meta({}: Route.MetaArgs) {
  return pageMeta({
    title: "БезПерсон: анонімна група психологічної підтримки онлайн",
    description: site.description,
    path: "/",
    imageAlt: "БезПерсон. Говорити можна без імені: анонімна група психологічної підтримки",
    schema: [serviceSchema.group],
  });
}

export default function Home() {
  return (
    <>
      <Hero />
      <Formats />
      <HowItWorks />
      <Rules />
      <UpcomingMeetings />
      <Ask />
    </>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-5 pt-28 sm:px-8 sm:pt-40 lg:grid-cols-2 lg:items-stretch lg:gap-16 lg:pb-24">
      <div className="flex flex-col justify-center">
        <h1 className="display rise text-[clamp(2.9rem,5.6vw,4.75rem)] leading-[1]" style={{ "--i": 1 } as React.CSSProperties}>
          Говорити можна <em>без&nbsp;імені</em>
        </h1>
        <p className="lead rise mt-7 max-w-xl" style={{ "--i": 2 } as React.CSSProperties}>
          {group.lead}
        </p>
        <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ "--i": 3 } as React.CSSProperties}>
          <a href={site.links.community} target="_blank" rel="noopener" className="btn btn-primary">
            Приєднатися до спільноти <Icon name="arrowUpRight" className="arrow size-4" />
          </a>
          <a href="#group" className="btn btn-ghost">
            Як це працює
          </a>
        </div>
      </div>
      <div className="rise" style={{ "--i": 3 } as React.CSSProperties}>
        <NextMeeting />
      </div>
    </section>
  );
}

function Formats() {
  return (
    <section id="group" className="bg-bg-2">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading
            title={
              <>
                Анонімна група <em>психологічної підтримки</em>
              </>
            }
          />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {formats.map((format, i) => (
            <Reveal key={format.title}>
              <article className="card h-full p-8 sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="grid size-11 place-items-center rounded-full bg-primary-soft font-display text-lg font-semibold text-primary">
                    {i + 1}
                  </span>
                  <span className="text-sm text-muted">{format.meta}</span>
                </div>
                <h3 className="display mt-8 text-3xl sm:text-[2.1rem]">{format.title}</h3>
                <p className="mt-4 text-muted">{format.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading
            title={
              <>
                Як відбуваються <em>зустрічі</em>
              </>
            }
          />
        </Reveal>
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {howItWorks.map((step) => (
            <Reveal key={step.title}>
              <li className="card h-full p-8">
                <span className="grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary">
                  <Icon name={step.icon} className="size-6" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-muted">{step.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Rules() {
  return (
    <section id="rules" className="bg-bg-2">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
      {/* Side by side only where each rule title fits on one line in its column (the longest needs ~280 px). */}
      <div className="grid gap-12 xl:grid-cols-[0.75fr_1.25fr] xl:gap-16">
        <div className="xl:sticky xl:top-28 xl:self-start">
          <Reveal>
            <SectionHeading
              title={
                <>
                  Наші правила <em>бережності</em>
                </>
              }
              lead="Щоб кожен почувався в безпеці, ми домовляємося про кілька простих речей."
            />
            <a href={site.links.community} target="_blank" rel="noopener" className="btn btn-primary mt-9 max-sm:w-full">
              Приєднатися до спільноти <Icon name="arrowUpRight" className="arrow size-4" />
            </a>
            <p className="mt-5 max-w-sm text-sm text-muted">{disclaimer}</p>
          </Reveal>
        </div>
        <ol className="grid gap-x-8 md:grid-cols-2">
          {rules.map((rule, i) => (
            <Reveal key={rule.title}>
              <li className="h-full border-t border-border py-5">
                <h3 className="flex items-baseline gap-2.5 font-semibold">
                  <span className="font-display text-sm text-primary">{String(i + 1).padStart(2, "0")}</span>
                  {rule.title}
                </h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">{rule.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
      </div>
    </section>
  );
}

function UpcomingMeetings() {
  return (
    <section id="schedule">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading
            title={
              <>
                Найближчі <em>зустрічі</em>
              </>
            }
            lead="Зустрічі проходять по вихідних. Формати чергуються: тематичні зустрічі та Q&A. Долучайтеся до зручної для вас."
          />
        </Reveal>
        <div className="mt-12">
          <Schedule />
        </div>
        <p className="mt-6 text-sm text-muted">
          Актуальний розклад і теми ми публікуємо у{" "}
          <a href={site.links.community} target="_blank" rel="noopener" className="font-medium text-primary underline underline-offset-4">
            Telegram-спільноті
          </a>
          .
        </p>
      </div>
    </section>
  );
}

function Ask() {
  return (
    // The one dark band on the site, a quiet room to type into. Last on the page: it runs straight into the footer,
    // cancelling the footer's top margin.
    <section id="ask" className="-mb-24 bg-text text-bg">
      <Reveal>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-24 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="display text-4xl sm:text-5xl">
              Запитай <em>анонімно</em>
            </h2>
            <p className="mt-5 max-w-md text-lg text-white/65">
              Є питання, яке складно поставити вголос? Напишіть його анонімно, і ми разом розберемо його на найближчій Q&A-зустрічі. Не треба
              вказувати ім'я чи контакти.
            </p>
          </div>
          <AskForm />
        </div>
      </Reveal>
    </section>
  );
}
