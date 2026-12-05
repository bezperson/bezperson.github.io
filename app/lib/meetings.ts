import { useEffect, useState } from "react";
import { parseCSV } from "./sheets";
import { schedule } from "./site";

export type Meeting = { start: Date; end: Date; qa: boolean; topic: string; link: string; time: string };
export type MeetingsState = { status: "loading" } | { status: "error" } | { status: "ready"; meetings: Meeting[] };

export const DAYS = ["Нд", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
export const MONTHS_SHORT = ["січ.", "лют.", "бер.", "квіт.", "трав.", "черв.", "лип.", "серп.", "вер.", "жовт.", "лист.", "груд."];
export const DAYS_FULL = ["Неділя", "Понеділок", "Вівторок", "Середа", "Четвер", "Пʼятниця", "Субота"];
export const MONTHS_GEN = ["січня", "лютого", "березня", "квітня", "травня", "червня", "липня", "серпня", "вересня", "жовтня", "листопада", "грудня"];

// Rows of the sheet as meetings. Columns: дата (YYYY-MM-DD), час (HH:MM), формат (qa or anything else), тема, посилання.
function toMeetings(text: string): Meeting[] {
  const rows = parseCSV(text).filter((row) => row.some((cell) => cell.trim() !== ""));
  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.trim());
  return rows
    .slice(1)
    .map((row) => Object.fromEntries(headers.map((h, i) => [h, (row[i] ?? "").trim()])))
    .filter((o) => o["дата"] && !Number.isNaN(new Date(`${o["дата"]}T${o["час"] || "00:00"}`).getTime()))
    .map((o) => {
      const start = new Date(`${o["дата"]}T${o["час"] || "00:00"}`);
      return {
        start,
        end: new Date(start.getTime() + schedule.durationMin * 60000),
        qa: (o["формат"] || "").toLowerCase() === "qa",
        topic: o["тема"] || "",
        link: o["посилання"] || "",
        time: o["час"] || "",
      };
    })
    .sort((a, b) => a.start.getTime() - b.start.getTime());
}

// One request per page view, however many parts of the page ask for the schedule.
let request: Promise<Meeting[]> | null = null;
function fetchMeetings() {
  request ??= fetch(schedule.src)
    .then((response) => {
      if (!response.ok) throw new Error(String(response.status));
      return response.text();
    })
    .then(toMeetings)
    .catch((error) => {
      request = null;
      throw error;
    });
  return request;
}

// The meetings that have not ended yet, and the current time, which ticks every minute so "live" stays true.
// Browser only: what is "upcoming" depends on when the page is opened.
export function useMeetings() {
  const [state, setState] = useState<MeetingsState>({ status: "loading" });
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let alive = true;
    fetchMeetings()
      .then((meetings) => alive && setState({ status: "ready", meetings }))
      .catch(() => alive && setState({ status: "error" }));
    const tick = window.setInterval(() => setNow(new Date()), 60000);
    return () => {
      alive = false;
      window.clearInterval(tick);
    };
  }, []);

  const upcoming = state.status === "ready" ? state.meetings.filter((m) => m.end > now) : [];
  return { status: state.status, upcoming, now };
}

export const isLive = (meeting: Meeting, now: Date) => now >= meeting.start && now < meeting.end;
export const hasLink = (meeting: Meeting) => /^https?:\/\//i.test(meeting.link);
export const meetingTitle = (meeting: Meeting) => meeting.topic || (meeting.qa ? "Відповіді на запитання учасників" : "Тематична зустріч");
export const meetingKind = (meeting: Meeting) => (meeting.qa ? "Q&A: ваші запитання" : "Тематична зустріч");
