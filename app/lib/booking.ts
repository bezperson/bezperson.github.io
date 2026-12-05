import { booking } from "./site";

// Dates for the booking calendar, all on the Kyiv wall clock whatever the visitor's own time zone.
// A day is a key "YYYY-MM-DD"; a slot is "YYYY-MM-DD HH:MM".

const { rules, timeZone } = booking;

export const DOW = ["Нд", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
const DOW_FULL = ["неділя", "понеділок", "вівторок", "середа", "четвер", "п'ятниця", "субота"];
export const MONTHS = ["січень", "лютий", "березень", "квітень", "травень", "червень", "липень", "серпень", "вересень", "жовтень", "листопад", "грудень"];
const MONTHS_GEN = ["січня", "лютого", "березня", "квітня", "травня", "червня", "липня", "серпня", "вересня", "жовтня", "листопада", "грудня"];

const pad = (n: number) => String(n).padStart(2, "0");
export const keyOf = (y: number, m: number, d: number) => `${y}-${pad(m)}-${pad(d)}`;
const parts = (key: string) => key.split("-").map(Number) as [number, number, number];

const kyivFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function kyivParts(date: Date) {
  const out: Record<string, number> = {};
  for (const part of kyivFormat.formatToParts(date)) out[part.type] = Number(part.value);
  return out;
}

// The instant (ms) at which a Kyiv wall-clock date and time happens. Two passes settle any DST offset.
export function kyivInstant(dateKey: string, time: string) {
  const [y, m, d] = parts(dateKey);
  const [hh, mm] = time.split(":").map(Number);
  const wall = Date.UTC(y, m - 1, d, hh, mm);
  let t = wall;
  for (let i = 0; i < 2; i++) {
    const p = kyivParts(new Date(t));
    t += wall - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
  }
  return t;
}

export function addDays(key: string, n: number) {
  const [y, m, d] = parts(key);
  const date = new Date(Date.UTC(y, m - 1, d + n));
  return keyOf(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());
}

export const dowOf = (key: string) => {
  const [y, m, d] = parts(key);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
};

export function humanDate(key: string) {
  const [, m, d] = parts(key);
  return `${DOW_FULL[dowOf(key)]}, ${d} ${MONTHS_GEN[m - 1]}`;
}

export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// Today in Kyiv and the last day that can be booked.
export function bookingRange() {
  const p = kyivParts(new Date());
  const first = keyOf(p.year, p.month, p.day);
  return { first, last: addDays(first, rules.weeksAhead * 7) };
}

export type Slot = { time: string; busy: boolean };

// The start times on a day, minus the ones too soon to book; busy ones stay in the list, marked.
export function slotsFor(dateKey: string, busy: Set<string>): Slot[] {
  if (!rules.days.includes(dowOf(dateKey))) return [];
  const { first, last } = bookingRange();
  if (dateKey < first || dateKey > last) return [];
  const earliest = Date.now() + rules.minNoticeHours * 3600000;
  return rules.times.filter((t) => kyivInstant(dateKey, t) >= earliest).map((time) => ({ time, busy: busy.has(`${dateKey} ${time}`) }));
}

// Every [year, month] the booking window touches.
export function monthsInRange() {
  const { first, last } = bookingRange();
  const out: [number, number][] = [];
  let [y, m] = parts(first);
  const [ly, lm] = parts(last);
  while (y < ly || (y === ly && m <= lm)) {
    out.push([y, m]);
    m++;
    if (m > 12) {
      m = 1;
      y++;
    }
  }
  return out;
}

export const daysInMonth = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate();

// The first month in the window with at least one slot, so the calendar never opens on an empty page.
export function firstUsefulMonth(busy: Set<string>) {
  const months = monthsInRange();
  for (let i = 0; i < months.length; i++) {
    const [y, m] = months[i];
    for (let d = 1; d <= daysInMonth(y, m); d++) if (slotsFor(keyOf(y, m, d), busy).length) return i;
  }
  return 0;
}

// A cell of the "busy" sheet as a slot key, in whichever date format Google Sheets wrote it.
function normalizeSlot(cell: string) {
  const s = cell.trim();
  let r: RegExpMatchArray | null;
  if ((r = s.match(/(\d{4})-(\d{1,2})-(\d{1,2})[ T,]+(\d{1,2}):(\d{2})/))) return `${keyOf(+r[1], +r[2], +r[3])} ${pad(+r[4])}:${r[5]}`;
  if ((r = s.match(/(\d{1,2})\.(\d{1,2})\.(\d{4})[ ,]+(\d{1,2}):(\d{2})/))) return `${keyOf(+r[3], +r[2], +r[1])} ${pad(+r[4])}:${r[5]}`;
  if ((r = s.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})[ ,]+(\d{1,2}):(\d{2})/))) return `${keyOf(+r[3], +r[1], +r[2])} ${pad(+r[4])}:${r[5]}`;
  return "";
}

// The taken slots from the published sheet. Google caches published sheets, so a changing parameter asks for a
// fresh copy. Without the sheet every slot shows as free.
export async function loadBusy(): Promise<Set<string>> {
  const src = booking.busySrc;
  const busy = new Set<string>();
  if (!/^https?:\/\//.test(src)) return busy;
  const response = await fetch(`${src}${src.includes("?") ? "&" : "?"}_=${Date.now()}`, { cache: "no-store" });
  if (!response.ok) throw new Error(String(response.status));
  for (const line of (await response.text()).split(/\r?\n/)) {
    for (const cell of line.split(",")) {
      const key = normalizeSlot(cell.replace(/"/g, ""));
      if (key) busy.add(key);
    }
  }
  return busy;
}

export type Method = "Telegram" | "Телефон" | "Instagram" | "Email";

export const METHODS: Record<
  Method,
  { label: string; placeholder: string; type: string; inputMode: "text" | "tel" | "email"; autoComplete: string; test: (v: string) => boolean; err: string; done: string }
> = {
  Telegram: {
    label: "Telegram",
    placeholder: "@username",
    type: "text",
    inputMode: "text",
    autoComplete: "off",
    test: (v) => /^@?[A-Za-z0-9_]{4,32}$/.test(v),
    err: "Вкажіть, будь ласка, Telegram у форматі @username.",
    done: "у Telegram",
  },
  Телефон: {
    label: "Номер телефону",
    placeholder: "+380 XX XXX XX XX",
    type: "tel",
    inputMode: "tel",
    autoComplete: "tel",
    test: (v) => /^\+?[\d\s()-]+$/.test(v) && v.replace(/\D/g, "").length >= 9,
    err: "Перевірте, будь ласка, номер телефону.",
    done: "на вказаний номер",
  },
  Instagram: {
    label: "Instagram",
    placeholder: "@username",
    type: "text",
    inputMode: "text",
    autoComplete: "off",
    test: (v) => /^@?[A-Za-z0-9_.]{1,30}$/.test(v),
    err: "Вкажіть, будь ласка, Instagram у форматі @username.",
    done: "в Instagram",
  },
  Email: {
    label: "Email",
    placeholder: "name@example.com",
    type: "email",
    inputMode: "email",
    autoComplete: "email",
    test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
    err: "Перевірте, будь ласка, email.",
    done: "на email",
  },
};
