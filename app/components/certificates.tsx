import { useCallback, useEffect, useRef, useState } from "react";
import type { Certificate } from "~/lib/site";
import { Icon } from "./icons";

// The diplomas on a strip that scrolls sideways; any of them opens full screen, where arrows, keys and swipes
// move between them. Without JavaScript each one is a plain link to the image.
export function Certificates({ items }: { items: Certificate[] }) {
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(0);
  const touchX = useRef<number | null>(null);

  // Which card sits closest to the left edge of the strip.
  const onScroll = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const cards = [...el.children] as HTMLElement[];
    const left = el.scrollLeft + cards[0].offsetLeft;
    let best = 0;
    cards.forEach((card, i) => {
      if (Math.abs(card.offsetLeft - left) < Math.abs(cards[best].offsetLeft - left)) best = i;
    });
    // At the far end of the strip the last cards share the view: count the last one as reached.
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) best = cards.length - 1;
    setCurrent(best);
  }, []);

  const scrollTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const cards = [...el.children] as HTMLElement[];
    const index = Math.max(0, Math.min(cards.length - 1, i));
    el.scrollTo({ left: cards[index].offsetLeft - cards[0].offsetLeft, behavior: "smooth" });
  };

  const show = (i: number) => setOpen((i + items.length) % items.length);

  const openViewer = (event: React.MouseEvent, i: number) => {
    if (!dialog.current?.showModal) return;
    event.preventDefault();
    setOpen(i);
    dialog.current.showModal();
    document.body.style.overflow = "hidden";
  };

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onClose = () => {
      document.body.style.overflow = "";
    };
    el.addEventListener("close", onClose);
    return () => el.removeEventListener("close", onClose);
  }, []);

  const item = items[open];

  return (
    <div>
      <div
        ref={track}
        onScroll={onScroll}
        tabIndex={0}
        aria-label="Дипломи та сертифікати"
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          if (event.key === "ArrowRight") scrollTo(current + 1);
          if (event.key === "ArrowLeft") scrollTo(current - 1);
        }}
        className="bleed no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4 sm:gap-5"
      >
        {items.map((cert, i) => (
          <figure key={cert.src} className="w-[80vw] max-w-[24rem] shrink-0 snap-start sm:w-[22rem] lg:w-[24rem]">
            <a
              href={cert.src}
              target="_blank"
              rel="noopener"
              onClick={(event) => openViewer(event, i)}
              aria-label={`Відкрити: ${cert.title}`}
              className="group relative block overflow-hidden rounded-3xl border border-border bg-surface p-3"
            >
              <img
                src={cert.src}
                alt={cert.alt}
                width={1600}
                height={1130}
                loading="lazy"
                className="aspect-[1600/1130] w-full rounded-2xl object-cover object-left transition-transform duration-700 ease-out-soft group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-6 right-6 grid size-11 place-items-center rounded-full bg-text text-bg opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Icon name="plus" className="size-5" />
              </span>
            </a>
            <figcaption className="mt-5 px-1">
              <span className="text-sm font-semibold text-primary">{cert.kind}</span>
              <span className="mt-1.5 block font-display text-xl font-semibold leading-snug">{cert.title}</span>
              <span className="mt-1 block text-sm text-muted">{cert.org}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="flex" role="tablist" aria-label="Оберіть документ">
          {items.map((cert, i) => (
            <button
              key={cert.src}
              type="button"
              role="tab"
              aria-selected={i === current}
              aria-label={`Документ ${i + 1} з ${items.length}`}
              onClick={() => scrollTo(i)}
              className="group grid h-6 min-w-6 place-items-center px-1"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-500 ease-out-soft ${i === current ? "w-8 bg-primary" : "w-2 bg-border group-hover:bg-muted"}`}
              />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <ArrowButton label="Попередні документи" icon="arrowLeft" disabled={current === 0} onClick={() => scrollTo(current - 1)} />
          <ArrowButton label="Наступні документи" icon="arrowRight" disabled={current === items.length - 1} onClick={() => scrollTo(current + 1)} />
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label="Перегляд документа"
        className="viewer"
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") show(open + 1);
          if (event.key === "ArrowLeft") show(open - 1);
        }}
        onTouchStart={(event) => {
          touchX.current = event.touches[0].clientX;
        }}
        onTouchEnd={(event) => {
          if (touchX.current === null) return;
          const dx = event.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) show(open + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}
      >
        <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-5 p-4 sm:p-10">
          <img key={item.src} src={item.src} alt={item.alt} className="rise pointer-events-auto max-h-[78dvh] w-auto max-w-full rounded-xl shadow-2xl" />
          <p className="pointer-events-auto text-center text-sm text-white/80">
            <span className="block font-semibold text-white">{item.title}</span>
            <span className="block">{item.org}</span>
          </p>
        </div>
        <button
          type="button"
          aria-label="Закрити"
          onClick={() => dialog.current?.close()}
          className="fixed right-4 top-4 grid size-12 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
        >
          <Icon name="close" className="size-6" />
        </button>
        {items.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Попередній документ"
              onClick={() => show(open - 1)}
              className="fixed left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20 sm:left-6"
            >
              <Icon name="arrowLeft" className="size-6" />
            </button>
            <button
              type="button"
              aria-label="Наступний документ"
              onClick={() => show(open + 1)}
              className="fixed right-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20 sm:right-6"
            >
              <Icon name="arrowRight" className="size-6" />
            </button>
          </>
        )}
      </dialog>
    </div>
  );
}

function ArrowButton({ label, icon, disabled, onClick }: { label: string; icon: "arrowLeft" | "arrowRight"; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-12 place-items-center rounded-full border border-border bg-surface transition-[opacity,border-color] duration-200 hover:border-text disabled:pointer-events-none disabled:opacity-35"
    >
      <Icon name={icon} className="size-5" />
    </button>
  );
}
