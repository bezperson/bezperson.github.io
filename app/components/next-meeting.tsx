import { DAYS_FULL, hasLink, isLive, MONTHS_GEN, meetingKind, meetingTitle, useMeetings } from "~/lib/meetings";
import { schedule, site } from "~/lib/site";
import { Icon } from "./icons";

const button = "btn btn-primary w-full";
// Pushes the button to the bottom when the card is stretched to the height of the hero text next to it.
const spacer = <div className="min-h-7 flex-1" aria-hidden />;

// The hero's answer to "when can I come?": the next meeting from the sheet, with the way in.
// A light panel that runs off the right edge of the screen, next to the hero text.
export function NextMeeting() {
  const { status, upcoming, now } = useMeetings();
  const meeting = upcoming[0];
  const live = meeting ? isLive(meeting, now) : false;

  return (
    <aside className="bleed-panel flex h-full flex-col border-y border-border bg-surface lg:border-l" aria-label="Найближча зустріч">
      <div className="flex items-center justify-between gap-3 text-sm font-semibold">
        <p className="text-muted">{live ? "Зараз у Zoom" : "Найближча зустріч"}</p>
        {live ? (
          <span className="flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1 text-primary">
            <span className="live-dot" /> Наживо
          </span>
        ) : (
          <span className="rounded-full bg-sage-soft px-3 py-1 text-xs text-sage">Безкоштовно</span>
        )}
      </div>

      {status === "loading" ? (
        <div className="mt-8 flex flex-1 flex-col gap-3" aria-busy>
          <div className="h-5 w-1/2 animate-pulse rounded-lg bg-bg-2" />
          <div className="h-16 w-2/5 animate-pulse rounded-xl bg-bg-2" />
          <div className="!mt-8 h-14 animate-pulse rounded-xl bg-bg-2" />
          <div className="!mt-auto h-13 animate-pulse rounded-full bg-bg-2" />
        </div>
      ) : meeting ? (
        <>
          <p className="mt-8 text-lg font-medium text-muted">
            {DAYS_FULL[meeting.start.getDay()]}, {meeting.start.getDate()} {MONTHS_GEN[meeting.start.getMonth()]}
          </p>
          <p className="font-display text-[clamp(4.5rem,8vw,6rem)] font-semibold leading-none tracking-tight">{meeting.time}</p>

          {/* The topic sits at the bottom of the panel; the way in appears under it once the sheet has a link. */}
          {spacer}
          <div className="border-t border-border pt-6">
            <p className="text-sm font-semibold text-primary">{meetingKind(meeting)}</p>
            <p className="mt-1 text-xl font-semibold leading-snug">{meetingTitle(meeting)}</p>
            <p className="mt-2 text-sm text-muted">{schedule.durationMin} хв у Zoom, без камери й реєстрації</p>
          </div>
          {hasLink(meeting) && (
            <a href={meeting.link} target="_blank" rel="noopener" className={`${button} mt-7`}>
              {live ? "Долучитися зараз" : "Долучитися до зустрічі"} <Icon name="arrowUpRight" className="arrow size-4" />
            </a>
          )}
        </>
      ) : (
        <>
          <p className="mt-8 font-display text-4xl font-semibold leading-tight">Щосуботи й щонеділі</p>
          <p className="mt-3 text-muted">Нові теми та посилання на зустрічі ми публікуємо в Telegram-спільноті.</p>
          {spacer}
          <a href={site.links.community} target="_blank" rel="noopener" className={button}>
            Дізнатися розклад <Icon name="arrowUpRight" className="arrow size-4" />
          </a>
        </>
      )}

      {upcoming.length > 1 && (
        <a href="#schedule" className="mt-4 block text-center text-sm font-medium text-muted transition-colors hover:text-primary">
          Усі найближчі зустрічі ↓
        </a>
      )}
    </aside>
  );
}
