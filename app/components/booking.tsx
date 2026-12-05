import { useEffect, useMemo, useRef, useState } from "react";
import {
  bookingRange,
  cap,
  daysInMonth,
  DOW,
  dowOf,
  firstUsefulMonth,
  humanDate,
  keyOf,
  loadBusy,
  type Method,
  METHODS,
  MONTHS,
  monthsInRange,
  slotsFor,
} from "~/lib/booking";
import { submitGoogleForm } from "~/lib/sheets";
import { booking, site } from "~/lib/site";
import { Icon } from "./icons";

const STEPS = ["Дата і час", "Ваші дані", "Готово"];

// Booking a consultation in three steps: a weekend day and time (Kyiv), a name and a way to reach you, done.
// The calendar depends on today's date, so it is drawn only in the browser; the prerendered page shows its frame.
export function Booking() {
  const [mounted, setMounted] = useState(false);
  const [busy, setBusy] = useState<Set<string>>(() => new Set());
  const [monthIdx, setMonthIdx] = useState(0);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [method, setMethod] = useState<Method>("Telegram");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [comment, setComment] = useState("");
  const [error, setError] = useState<React.ReactNode>(null);
  const [invalid, setInvalid] = useState<"name" | "contact" | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const details = useRef<HTMLDivElement>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  const contactInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
    setMonthIdx(firstUsefulMonth(new Set()));
    loadBusy()
      .then(setBusy)
      .catch(() => {});
  }, []);

  // A slot that turns out to be taken once the sheet arrives is let go.
  useEffect(() => {
    if (date && time && busy.has(`${date} ${time}`)) setTime("");
  }, [busy, date, time]);

  const ready = Boolean(date && time);
  const step = done ? 3 : ready ? 2 : 1;

  const pickTime = (value: string) => {
    setTime(value);
    // The form opens under the calendar: bring it into view if it is below the fold.
    requestAnimationFrame(() => {
      const box = details.current?.getBoundingClientRect();
      if (box && box.top > window.innerHeight - 200) details.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready) return;
    const m = METHODS[method];
    if (!name.trim()) {
      setInvalid("name");
      setError("Вкажіть, будь ласка, як до вас звертатися.");
      nameInput.current?.focus();
      return;
    }
    if (!m.test(contact.trim())) {
      setInvalid("contact");
      setError(m.err);
      contactInput.current?.focus();
      return;
    }

    const data = new FormData();
    data.append(booking.fields.slot, `${date} ${time} (${DOW[dowOf(date)]})`);
    data.append(booking.fields.method, method);
    data.append(booking.fields.name, name.trim());
    data.append(booking.fields.contact, contact.trim());
    data.append(booking.fields.comment, comment.trim());

    setSending(true);
    setError(null);
    try {
      await submitGoogleForm(booking.action, data);
      setBusy((prev) => new Set(prev).add(`${date} ${time}`));
      setDone(true);
      const top = root.current?.getBoundingClientRect().top ?? 0;
      if (top < 0) root.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      setError("Немає зʼєднання. Спробуйте, будь ласка, ще раз трохи пізніше.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div ref={root} className="card scroll-mt-28 overflow-hidden p-5 sm:p-10 lg:p-12">
      <ol aria-label="Етапи запису" className="flex items-center gap-2 sm:gap-3">
        {STEPS.map((label, i) => {
          const n = i + 1;
          const state = n < step ? "done" : n === step ? "active" : "todo";
          return (
            <li key={label} className="flex min-w-0 flex-1 items-center gap-2 last:flex-none sm:gap-3" aria-current={state === "active" ? "step" : undefined}>
              <span
                className={`grid size-9 shrink-0 place-items-center rounded-full text-sm font-semibold transition-colors duration-500 ${
                  state === "todo" ? "border border-border text-muted" : "bg-primary text-on-primary"
                }`}
              >
                {state === "done" ? <Icon name="check" className="size-4" /> : n}
              </span>
              <span className={`hidden whitespace-nowrap text-sm font-semibold sm:inline ${state === "todo" ? "text-muted" : ""}`}>{label}</span>
              {n < STEPS.length && (
                <span className="relative h-px flex-1 overflow-hidden bg-border">
                  <span className={`absolute inset-0 origin-left bg-primary transition-transform duration-700 ease-out-soft ${n < step ? "scale-x-100" : "scale-x-0"}`} />
                </span>
              )}
            </li>
          );
        })}
      </ol>

      {done ? (
        <Done date={date} time={time} method={method} />
      ) : (
        <form onSubmit={onSubmit} noValidate className="mt-10">
          <h2 className="display text-3xl sm:text-4xl">
            Оберіть зручний <em>час для зустрічі</em>
          </h2>
          <p className="mt-4 max-w-xl text-muted">Консультації онлайн, 50 хвилин. Після запису я напишу вам, щоб підтвердити зустріч.</p>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
            {mounted ? (
              <Calendar monthIdx={monthIdx} setMonthIdx={setMonthIdx} busy={busy} selected={date} onSelect={(key) => key !== date && (setDate(key), setTime(""))} />
            ) : (
              <div className="h-[22rem] animate-pulse rounded-3xl bg-bg-2" />
            )}
            <Times date={date} time={time} busy={busy} onSelect={pickTime} mounted={mounted} />
          </div>

          <div ref={details} hidden={!ready} className="scroll-mt-28">
            <div key={`${date} ${time}`} className="rise mt-10 flex items-center gap-4 rounded-3xl bg-primary-soft p-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary text-on-primary">
                <Icon name="calendar" className="size-6" />
              </span>
              <p className="leading-tight">
                <span className="block font-display text-xl font-semibold">{ready && `${cap(humanDate(date))}, ${time}`}</span>
                <small className="text-sm text-muted">Онлайн-консультація на 50 хвилин, час за Києвом</small>
              </p>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div>
                <label htmlFor="bkName" className="mb-2 block text-sm font-bold">
                  Ім'я
                </label>
                <input
                  ref={nameInput}
                  id="bkName"
                  type="text"
                  required
                  autoComplete="given-name"
                  placeholder="Як до вас звертатися?"
                  value={name}
                  aria-invalid={invalid === "name" || undefined}
                  onChange={(event) => {
                    setName(event.target.value);
                    setInvalid(null);
                    setError(null);
                  }}
                  className="field"
                />
              </div>
              <div>
                <span id="bkMethodLabel" className="mb-2 block text-sm font-bold">
                  Як з вами зв'язатися
                </span>
                <div role="radiogroup" aria-labelledby="bkMethodLabel" className="grid grid-cols-2 gap-1.5 rounded-[18px] bg-bg-2 p-1.5 sm:grid-cols-4">
                  {(Object.keys(METHODS) as Method[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      role="radio"
                      aria-checked={method === key}
                      onClick={() => {
                        setMethod(key);
                        setInvalid(null);
                        setError(null);
                        contactInput.current?.focus();
                      }}
                      className={`rounded-[13px] px-3 py-2.5 text-sm font-bold transition-all duration-300 ${
                        method === key ? "bg-surface text-text shadow-sm" : "text-muted hover:text-text"
                      }`}
                    >
                      {key}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6">
              <label htmlFor="bkContact" className="mb-2 block text-sm font-bold">
                {METHODS[method].label}
              </label>
              <input
                ref={contactInput}
                id="bkContact"
                required
                type={METHODS[method].type}
                inputMode={METHODS[method].inputMode}
                autoComplete={METHODS[method].autoComplete}
                placeholder={METHODS[method].placeholder}
                value={contact}
                aria-invalid={invalid === "contact" || undefined}
                onChange={(event) => {
                  setContact(event.target.value);
                  setInvalid(null);
                  setError(null);
                }}
                className="field"
              />
            </div>

            <div className="mt-6">
              <label htmlFor="bkComment" className="mb-2 block text-sm font-bold">
                Коментар <span className="font-normal text-muted">(необов'язково)</span>
              </label>
              <textarea
                id="bkComment"
                rows={3}
                placeholder="Наприклад, у який час вам зручніше, щоб я написала"
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                className="field resize-y"
              />
            </div>

            {error && (
              <p role="alert" className="mt-5 rounded-2xl bg-[rgb(212_60_60/0.1)] px-4 py-3 text-sm font-semibold text-[#c23434]">
                {error}
              </p>
            )}

            <button type="submit" disabled={sending} className="btn btn-primary mt-8 w-full">
              {sending ? "Надсилаємо…" : "Записатися"} {!sending && <Icon name="arrowRight" className="arrow size-4" />}
            </button>
            <p className="mt-4 text-center text-sm text-muted">Натискаючи «Записатися», ви погоджуєтесь, що я зв'яжуся з вами обраним способом.</p>
          </div>
        </form>
      )}
    </div>
  );
}

function Calendar({
  monthIdx,
  setMonthIdx,
  busy,
  selected,
  onSelect,
}: {
  monthIdx: number;
  setMonthIdx: (i: number) => void;
  busy: Set<string>;
  selected: string;
  onSelect: (key: string) => void;
}) {
  const months = useMemo(monthsInRange, []);
  const index = Math.min(Math.max(monthIdx, 0), months.length - 1);
  const [y, m] = months[index];
  const today = bookingRange().first;
  // Weeks start on Monday.
  const offset = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7;

  return (
    <div className="rounded-3xl border border-border p-4 sm:p-6">
      <div className="flex items-center justify-between">
        <MonthButton label="Попередній місяць" icon="arrowLeft" disabled={index === 0} onClick={() => setMonthIdx(index - 1)} />
        <p className="font-display text-xl font-semibold capitalize" aria-live="polite">
          {MONTHS[m - 1]} {y}
        </p>
        <MonthButton label="Наступний місяць" icon="arrowRight" disabled={index === months.length - 1} onClick={() => setMonthIdx(index + 1)} />
      </div>
      <div aria-hidden className="mt-5 grid grid-cols-7 text-center text-xs font-medium text-muted">
        {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"].map((d) => (
          <span key={d} className="py-2">
            {d}
          </span>
        ))}
      </div>
      <div key={`${y}-${m}`} className="rise mt-1 grid grid-cols-7 gap-1">
        {Array.from({ length: offset }, (_, i) => (
          <span key={`pad-${i}`} />
        ))}
        {Array.from({ length: daysInMonth(y, m) }, (_, i) => {
          const key = keyOf(y, m, i + 1);
          const slots = slotsFor(key, busy);
          const open = slots.length > 0;
          const full = open && slots.every((slot) => slot.busy);
          const isSelected = key === selected;
          return (
            <button
              key={key}
              type="button"
              disabled={!open}
              tabIndex={open ? undefined : -1}
              aria-pressed={open ? isSelected : undefined}
              aria-label={open ? `${humanDate(key)}${full ? ", усе зайнято" : ""}` : undefined}
              onClick={() => onSelect(key)}
              className={`relative grid aspect-square place-items-center rounded-2xl text-[15px] font-medium transition-colors duration-200 ${
                isSelected
                  ? "bg-primary text-on-primary"
                  : open
                    ? full
                      ? "text-muted line-through decoration-1"
                      : "bg-primary-soft text-text hover:bg-primary hover:text-on-primary"
                    : "text-[color-mix(in_srgb,var(--muted)_45%,transparent)]"
              } ${key === today && !isSelected ? "ring-1 ring-text ring-inset" : ""}`}
            >
              {i + 1}
              {open && !full && !isSelected && <span className="absolute bottom-1.5 size-1 rounded-full bg-primary" aria-hidden />}
            </button>
          );
        })}
      </div>
      <p className="mt-5 flex items-center gap-2 text-xs text-muted">
        <span className="size-3 rounded-md bg-primary-soft" aria-hidden /> Є вільний час. Консультації проходять по суботах і неділях
      </p>
    </div>
  );
}

function MonthButton({ label, icon, disabled, onClick }: { label: string; icon: "arrowLeft" | "arrowRight"; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-10 place-items-center rounded-full border border-border transition-[opacity,border-color] hover:border-text disabled:pointer-events-none disabled:opacity-30"
    >
      <Icon name={icon} className="size-4" />
    </button>
  );
}

function Times({ date, time, busy, onSelect, mounted }: { date: string; time: string; busy: Set<string>; onSelect: (t: string) => void; mounted: boolean }) {
  const slots = mounted && date ? slotsFor(date, busy) : [];

  if (!date || !slots.length) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-border p-8 text-center">
        <span className="grid size-14 place-items-center rounded-full bg-bg-2 text-muted">
          <Icon name="clock" className="size-6" />
        </span>
        <p className="max-w-56 text-muted">Оберіть день у календарі, і тут з'являться вільні години.</p>
      </div>
    );
  }

  const allBusy = slots.every((slot) => slot.busy);

  return (
    <div key={date} aria-live="polite">
      <p className="font-display text-2xl font-semibold">{cap(humanDate(date))}</p>
      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {slots.map((slot, i) => (
          <button
            key={slot.time}
            type="button"
            disabled={slot.busy}
            title={slot.busy ? "Зайнято" : undefined}
            aria-label={slot.busy ? `${slot.time}, зайнято` : undefined}
            aria-pressed={slot.busy ? undefined : slot.time === time}
            onClick={() => onSelect(slot.time)}
            style={{ "--i": i } as React.CSSProperties}
            className={`rise rounded-2xl border py-3.5 text-base font-semibold transition-colors duration-200 ${
              slot.time === time
                ? "border-primary bg-primary text-on-primary"
                : slot.busy
                  ? "border-border text-muted line-through opacity-50"
                  : "border-border bg-surface hover:border-primary hover:text-primary"
            }`}
          >
            {slot.time}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted">{allBusy ? "На цей день усе зайнято. Оберіть, будь ласка, інший." : "Час вказано за Києвом."}</p>
    </div>
  );
}

function Done({ date, time, method }: { date: string; time: string; method: Method }) {
  return (
    <div className="rise mx-auto max-w-lg py-14 text-center">
      <span className="mx-auto grid size-20 place-items-center rounded-full bg-primary-soft text-primary">
        <Icon name="check" className="size-9" />
      </span>
      <h2 className="display mt-7 text-4xl">
        Дякую, <em>ви записані</em>
      </h2>
      <p className="mt-5 font-display text-2xl font-semibold">
        {cap(humanDate(date))}, {time}
      </p>
      <p className="mt-4 text-muted">
        Протягом доби я напишу вам {METHODS[method].done}, щоб підтвердити зустріч і розповісти про деталі.
      </p>
      <p className="mt-4 text-sm text-muted">
        Якщо плани зміняться, просто{" "}
        <a href={site.links.telegram} target="_blank" rel="noopener" className="font-semibold text-text underline decoration-primary decoration-2 underline-offset-4">
          напишіть мені
        </a>
        , і ми знайдемо інший час.
      </p>
    </div>
  );
}
