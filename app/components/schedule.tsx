import { DAYS, hasLink, isLive, type Meeting, meetingKind, meetingTitle, MONTHS_SHORT, useMeetings } from "~/lib/meetings";
import { schedule, site } from "~/lib/site";
import { Icon } from "./icons";

// The next meetings, straight from the Google Sheet (see app/lib/meetings.ts).
export function Schedule() {
  const { status, upcoming: all, now } = useMeetings();

  if (status === "loading") {
    return (
      <div className="border-t border-border" aria-busy>
        {[0, 1].map((i) => (
          <div key={i} className="flex items-center gap-6 border-b border-border py-7">
            <div className="h-14 w-20 animate-pulse rounded-xl bg-bg-2" />
            <div className="h-12 flex-1 animate-pulse rounded-xl bg-bg-2" />
          </div>
        ))}
        <p className="sr-only">Завантажуємо розклад…</p>
      </div>
    );
  }

  const upcoming = all.slice(0, schedule.max);

  if (!upcoming.length) {
    return (
      <div className="card flex flex-col items-center gap-4 px-6 py-12 text-center">
        <span className="grid size-14 place-items-center rounded-full bg-primary-soft text-primary">
          <Icon name="calendar" className="size-6" />
        </span>
        <p className="max-w-md text-muted">
          {status === "error"
            ? "Не вдалося завантажити розклад. Актуальні зустрічі шукайте в нашій Telegram-спільноті."
            : "Найближчі зустрічі зʼявляться тут незабаром. Актуальний розклад є в нашій Telegram-спільноті."}
        </p>
        <a href={site.links.community} target="_blank" rel="noopener" className="btn btn-ghost max-sm:w-full">
          Відкрити спільноту <Icon name="arrowUpRight" className="arrow size-4" />
        </a>
      </div>
    );
  }

  return (
    <ol className="border-t border-border">
      {upcoming.map((meeting, i) => (
        <MeetingRow key={meeting.start.getTime() + meeting.topic} meeting={meeting} now={now} index={i} />
      ))}
    </ol>
  );
}

// One line of the timetable: the date, what it is about, and the way in.
function MeetingRow({ meeting, now, index }: { meeting: Meeting; now: Date; index: number }) {
  const live = isLive(meeting, now);
  const minutesLeft = Math.max(1, Math.ceil((meeting.end.getTime() - now.getTime()) / 60000));

  return (
    <li
      style={{ "--i": index } as React.CSSProperties}
      className="rise grid grid-cols-[4.5rem_1fr] items-center gap-x-5 gap-y-4 border-b border-border py-6 sm:grid-cols-[7rem_1fr_auto] sm:gap-x-8 sm:py-7"
    >
      <div className="leading-none">
        <span className={`block font-display text-5xl font-semibold tracking-tight ${live ? "text-primary" : ""}`}>
          {meeting.start.getDate()}
        </span>
        <span className="mt-1.5 block text-sm font-medium text-muted">
          {MONTHS_SHORT[meeting.start.getMonth()]}, {DAYS[meeting.start.getDay()].toLowerCase()}
        </span>
      </div>

      <div className="min-w-0">
        <p className={`text-sm font-semibold ${meeting.qa ? "text-sage" : "text-primary"}`}>{meetingKind(meeting)}</p>
        <h3 className="mt-1 text-xl font-semibold leading-snug">{meetingTitle(meeting)}</h3>
        <p className={`mt-1.5 flex items-center gap-2 text-sm ${live ? "font-semibold text-primary" : "text-muted"}`}>
          {live ? (
            <>
              <span className="live-dot" /> Зараз триває, залишилось {minutesLeft} хв
            </>
          ) : (
            <>
              {meeting.time}, {schedule.durationMin} хв у Zoom
            </>
          )}
        </p>
      </div>

      <div className="col-start-2 sm:col-start-3">
        {hasLink(meeting) ? (
          <a href={meeting.link} target="_blank" rel="noopener" className={`btn ${live ? "btn-primary" : "btn-ghost"} min-h-11 px-5 text-[15px] max-sm:w-full`}>
            {live ? "Долучитися зараз" : "Долучитися"} <Icon name="arrowUpRight" className="arrow size-4" />
          </a>
        ) : (
          <span className="block text-sm text-muted sm:max-w-44 sm:text-right">Посилання зʼявиться ближче до зустрічі</span>
        )}
      </div>
    </li>
  );
}
