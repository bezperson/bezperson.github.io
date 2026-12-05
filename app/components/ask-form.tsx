import { useState } from "react";
import { submitGoogleForm } from "~/lib/sheets";
import { askForm } from "~/lib/site";
import { Icon } from "./icons";

type Status = "idle" | "sending" | "sent" | "error";

// A question typed like a message to nobody in particular. On send it floats away and only its text reaches the
// Google Form: no name, no contacts, no email.
export function AskForm() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [flying, setFlying] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!text.trim()) return;
    setStatus("sending");
    try {
      await submitGoogleForm(askForm.action, new FormData(event.currentTarget));
      setFlying(text);
      setText("");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form action={askForm.action} method="POST" onSubmit={onSubmit} className="relative">
      {flying && (
        <p
          key={flying}
          aria-hidden
          onAnimationEnd={() => setFlying("")}
          className="fly-away pointer-events-none absolute inset-x-6 top-6 z-10 line-clamp-3 rounded-2xl rounded-br-sm bg-primary px-5 py-3 text-on-primary"
        >
          {flying}
        </p>
      )}
      <label htmlFor="question" className="sr-only">
        Ваше запитання
      </label>
      {/* Made for the dark band it sits on: a soft, lighter field that lights its edge in the accent on focus. */}
      <div className="rounded-[28px] bg-white/[0.06] p-2 ring-1 ring-white/12 transition-[background-color,box-shadow] duration-300 focus-within:bg-white/[0.09] focus-within:ring-2 focus-within:ring-primary">
        <textarea
          id="question"
          name={askForm.field}
          rows={5}
          required
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            if (status !== "sending") setStatus("idle");
          }}
          placeholder="Напишіть своє запитання тут… Воно повністю анонімне."
          className="block w-full resize-none bg-transparent px-4 pt-3.5 text-[17px] leading-relaxed text-bg placeholder:text-white/40 outline-none focus:outline-none focus-visible:outline-none"
        />
        <div className="mt-1 flex items-center justify-between gap-3 border-t border-white/10 px-2 pb-0.5 pt-2.5">
          <span className="flex items-center gap-2 pl-2 text-[13px] text-white/50">
            <Icon name="lock" className="size-4" /> Без імені й контактів
          </span>
          <button type="submit" disabled={status === "sending" || !text.trim()} className="btn btn-primary min-h-11 px-5 disabled:bg-white/10 disabled:text-white/40 disabled:opacity-100">
            {status === "sending" ? "Надсилаємо…" : "Надіслати анонімно"}
            <Icon name="send" className="arrow size-4" />
          </button>
        </div>
      </div>
      <p role="status" aria-live="polite" className="mt-4 min-h-6 text-sm">
        {status === "sent" && <span className="text-[#a8c9ad]">Дякуємо за ваше запитання 🤍 Ми дбайливо розберемо його на одній із найближчих зустрічей.</span>}
        {status === "error" && <span className="text-[#f2a988]">Немає зʼєднання. Спробуйте, будь ласка, трохи пізніше.</span>}
      </p>
    </form>
  );
}
