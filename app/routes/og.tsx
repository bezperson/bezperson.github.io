import { useSearchParams } from "react-router";
import { Mark, Wordmark } from "~/components/logo";

// The link preview cards (1200 by 630) and the app icons, photographed by scripts/og.mjs into public/. Never built:
// the route exists only while that script runs (OG_CARD=1). ?page= picks the card, ?page=icon the icon.
const cards = {
  home: {
    title: (
      <>
        Говорити можна <em>без&nbsp;імені</em>
      </>
    ),
    sub: "Анонімна група психологічної підтримки.",
    chips: ["Анонімно", "Без камери", "Під модерацією психолога"],
  },
  consultations: {
    title: (
      <>
        Бережний простір, де можна <em>видихнути</em>
      </>
    ),
    sub: "Онлайн-консультації клінічного психолога Рімми Петруні.",
    chips: ["50 хвилин", "1500 грн", "Zoom або Google Meet"],
  },
  contact: {
    title: (
      <>
        Запис на <em>консультацію</em>
      </>
    ),
    sub: "Оберіть вільний час онлайн або напишіть у Telegram.",
    chips: ["Субота й неділя", "Онлайн", "Конфіденційно"],
  },
};

export default function OgCard() {
  const [params] = useSearchParams();
  const page = params.get("page") ?? "home";

  // The app icon: the mark, edge to edge (the system rounds the corners itself), the ring well inside the safe zone.
  // Sized in pixels from ?size=, because headless Chrome will not make a window narrower than about 500 px.
  if (page === "icon") {
    const size = Number(params.get("size") ?? 512);
    return (
      <div className="fixed left-0 top-0 z-[100] grid place-items-center bg-primary" style={{ width: size, height: size }}>
        <span className="block rounded-full border-bg" style={{ width: size * 0.44, height: size * 0.44, borderWidth: size * 0.11 }} />
      </div>
    );
  }

  const card = cards[page as keyof typeof cards] ?? cards.home;
  return (
    <div className="fixed inset-0 z-[100] h-[630px] w-[1200px] overflow-hidden bg-bg">
      {/* The ring of the logo, large and cropped by the corner. */}
      <span aria-hidden className="absolute -bottom-[260px] -right-[200px] size-[640px] rounded-full border-[90px] border-bg-2" />
      <div className="relative flex h-full flex-col justify-between p-20">
        <div className="flex items-center justify-between">
          <Wordmark className="text-[44px]" />
          <Mark className="size-16" />
        </div>
        <div>
          <p className="display max-w-[980px] text-[88px] leading-[1]">{card.title}</p>
          <p className="mt-6 text-[28px] text-muted">{card.sub}</p>
          <ul className="mt-8 flex gap-3">
            {card.chips.map((chip) => (
              <li key={chip} className="rounded-full border border-border bg-surface px-6 py-2.5 text-[22px] font-medium">
                {chip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
