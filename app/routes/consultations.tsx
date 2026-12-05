import { Link } from "react-router";
import type { Route } from "./+types/consultations";
import { Breathing } from "~/components/breathing";
import { Certificates } from "~/components/certificates";
import { Icon } from "~/components/icons";
import { Reveal } from "~/components/reveal";
import { SectionHeading } from "~/components/section-heading";
import { pageMeta, serviceSchema } from "~/lib/meta";
import { about, certificates, courses, helpWith, intro, services, site } from "~/lib/site";

export function meta({}: Route.MetaArgs) {
  return pageMeta({
    title: "Онлайн-консультації психолога Рімми Петруні | БезПерсон",
    description:
      "Індивідуальні онлайн-консультації клінічного психолога Рімми Петруні: тривожність, вигорання, стрес, стосунки. 50 хвилин у Zoom, 1500 грн.",
    path: "/consultations/",
    image: "/og-consultations.png",
    imageAlt: "Рімма Петруня, клінічний психолог. Бережний простір, де можна видихнути і бути собою",
    crumbs: [{ name: "Консультації", path: "/consultations/" }],
    schema: [serviceSchema.consultation, serviceSchema.group],
  });
}

export default function Consultations() {
  return (
    <>
      <Hero />
      <About />
      <HelpWith />
      <Services />
      <Education />
      <Breathe />
    </>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-5 pt-28 sm:px-8 sm:pt-40 lg:grid-cols-2 lg:items-stretch lg:gap-16 lg:pb-24">
      <div className="flex flex-col justify-center">
        <h1 className="display rise text-[clamp(2.4rem,3.9vw,3.4rem)]" style={{ "--i": 1 } as React.CSSProperties}>
          Бережний простір, де можна <em>видихнути</em> і бути собою
        </h1>
        <p className="lead rise mt-6 max-w-xl" style={{ "--i": 2 } as React.CSSProperties}>
          {intro.lead}
        </p>
        <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ "--i": 3 } as React.CSSProperties}>
          <Link to="/contact/#booking" className="btn btn-primary">
            Записатися на консультацію <Icon name="arrowRight" className="arrow size-4" />
          </Link>
          <Link to="/" className="btn btn-ghost">
            Група БезПерсон
          </Link>
        </div>
        <ul className="rise mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-[15px] font-medium" style={{ "--i": 4 } as React.CSSProperties}>
          {intro.badges.map((badge) => (
            <li key={badge} className="flex items-center gap-2">
              <Icon name="check" className="size-4 text-primary" />
              {badge}
            </li>
          ))}
        </ul>
      </div>

      <ProfileCard />
    </section>
  );
}

// In place of a photo: her own words, signed, and the three things people ask first.
function ProfileCard() {
  return (
    <figure className="rise bleed-panel flex h-full flex-col border-y border-border bg-surface lg:border-l" style={{ "--i": 3 } as React.CSSProperties}>
      <svg viewBox="0 0 32 24" className="h-7 w-auto self-start text-primary" aria-hidden>
        <path fill="currentColor" d="M0 24V14.4C0 6.6 4.2 1.8 12.2 0l1.4 3.4C9.2 4.8 7 7.5 6.8 11H13v13H0Zm18.4 0V14.4C18.4 6.6 22.6 1.8 30.6 0L32 3.4c-4.4 1.4-6.6 4.1-6.8 7.6h6.2v13H18.4Z" />
      </svg>
      <div className="min-h-6 flex-1" aria-hidden />
      <blockquote className="font-display text-[1.75rem] font-medium leading-snug tracking-tight text-balance sm:text-[2.1rem]">
        {about.quote}
      </blockquote>
      <figcaption className="mt-7 flex items-center gap-3.5">
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-on-primary">
          <Icon name="psi" className="size-6" />
        </span>
        <span>
          <span className="block font-semibold leading-tight">{site.psychologist}</span>
          <span className="block text-sm text-muted">Клінічний психолог, магістр психології</span>
        </span>
      </figcaption>
      <div className="min-h-8 flex-1" aria-hidden />
      <dl className="grid grid-cols-3 gap-3 border-t border-border pt-6">
        {about.stats.map((stat) => (
          <div key={stat.label}>
            <dt className="sr-only">{stat.label}</dt>
            <dd className="font-display text-xl font-semibold leading-tight">{stat.value}</dd>
            <dd className="mt-0.5 text-[13px] text-muted">{stat.label}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

function About() {
  return (
    <section id="about" className="bg-bg-2">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-24 sm:px-8 sm:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <SectionHeading title="Хто я" />
          <dl className="mt-10 border-t border-border">
            {about.facts.map((fact) => (
              <div key={fact.label} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-border py-4 text-[15px]">
                <dt className="text-muted">{fact.label}</dt>
                <dd className="font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal>
          <div className="space-y-5">
            <p className="text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">{about.story[0]}</p>
            {about.story.slice(1).map((paragraph) => (
              <p key={paragraph} className="text-lg leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function HelpWith() {
  return (
    <section id="help">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading title={<>З чим я <em>допомагаю</em></>} lead="Якщо ви впізнали тут себе, ви в правильному місці." />
        </Reveal>
        <Reveal>
          <ul className="mt-10 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
            {helpWith.map((item) => (
              <li key={item} className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3.5 sm:px-5 sm:py-4">
                <Icon name="check" className="size-4 shrink-0 text-primary" />
                <span className="text-[15px] font-semibold leading-snug sm:text-base">{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Services() {
  return (
    // Same background as the list above it, so it only needs space below.
    <section id="services">
      <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 sm:pb-28">
        <Reveal>
          <SectionHeading title="Послуги" />
        </Reveal>
        <div className="mt-12 grid gap-4 sm:gap-5 lg:grid-cols-2">
          {services.map((service, i) => {
            const accent = i === 1;
            return (
              <Reveal key={service.title}>
                <article className={`flex h-full flex-col rounded-3xl p-6 sm:p-10 ${accent ? "bg-bg-2" : "card"}`}>
                  <h3 className="display text-[1.7rem] sm:text-[2.1rem]">{service.title}</h3>
                  <p className={`mt-3 font-display text-3xl font-semibold sm:text-4xl ${accent ? "text-primary" : ""}`}>{service.price}</p>
                  <p className="mt-4 text-muted">{service.text}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {service.meta.map((row) => (
                      <li
                        key={row.text}
                        className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium ${accent ? "bg-surface" : "bg-bg-2"}`}
                      >
                        <Icon name={row.icon} className="size-4 text-muted" />
                        {row.text}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    <Link to={service.cta.to} className={`btn w-full ${accent ? "btn-ghost border-transparent" : "btn-primary"}`}>
                      {service.cta.label} <Icon name="arrowRight" className="arrow size-4" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Education() {
  const years = [...new Set(courses.map((course) => course.date.slice(-4)))];

  return (
    // Follows the services on the same background, so the space above comes from there.
    <section id="certificates">
      <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 sm:pb-28">
        <Reveal>
          <SectionHeading
            title={
              <>
                Освіта та <em>сертифікати</em>
              </>
            }
            lead="Моя кваліфікація підтверджена дипломами та сертифікатами. Натисніть на документ, щоб переглянути його у повному розмірі."
          />
        </Reveal>
        <div className="mt-12">
          <Certificates items={certificates} />
        </div>

        <div className="mt-24 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <h3 className="display text-3xl sm:text-4xl">Підвищення кваліфікації</h3>
            <p className="mt-4 text-muted">Курси та інтенсиви за останні три роки.</p>
          </Reveal>
          <Reveal>
            {/* One line down the side; a filled dot for every year, a small one for every course. */}
            <ol className="relative">
              <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-border" />
              {years.map((year) => (
                <li key={year} className="relative pb-10 pl-9 last:pb-0 sm:pl-11">
                  <span aria-hidden className="absolute left-0 top-[0.45rem] size-[11px] rounded-full bg-primary ring-[5px] ring-bg" />
                  <p className="font-display text-2xl font-semibold leading-none text-primary">{year}</p>
                  <ul className="mt-5 space-y-4">
                    {courses
                      .filter((course) => course.date.endsWith(year))
                      .map((course) => (
                        <li key={course.name + course.date} className="relative grid grid-cols-[3.25rem_1fr] gap-3 text-[15px] sm:grid-cols-[3.75rem_1fr]">
                          <span aria-hidden className="absolute -left-[33px] top-[0.6rem] size-[5px] rounded-full bg-[#cfc5b8] sm:-left-[41px]" />
                          <time className="pt-px text-sm text-muted">{course.date.slice(0, 5)}</time>
                          <div>
                            <p className="font-medium leading-snug">{course.name}</p>
                            {course.org && <p className="mt-0.5 text-sm text-muted">{course.org}</p>}
                          </div>
                        </li>
                      ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Breathe() {
  return (
    // Last on the page: it runs straight into the footer, cancelling the footer's top margin.
    <section id="breathe" className="-mb-24 bg-bg-2">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 sm:px-8 sm:py-28 lg:grid-cols-2">
        <Reveal>
          <SectionHeading
            title={
              <>
                Зробімо паузу й <em>подихаймо</em> разом
              </>
            }
            lead="Коли тривожно, допомагає сповільнити дихання. Утримуйте коло, поки рамка росте, і вдихайте. Відпускайте, коли вона зменшується, і повільно видихайте. Спробуйте потрапити в ритм."
          />
        </Reveal>
        <Breathing />
      </div>
    </section>
  );
}
