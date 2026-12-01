"use client";
import { useState } from "react";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

export default function Apply() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setError("");

    // Open TikTok straight away (inside the click) so pop-up blockers allow it.
    window.open(site.applyUrl, "_blank", "noopener,noreferrer");

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const field = "mt-1 w-full rounded-xl border-2 border-ink/15 bg-white px-4 py-3 focus:border-cobalt";

  return (
    <section id="apply" className="bg-ink py-20 text-paper md:py-28">
      <div className="container-x grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-4xl font-extrabold sm:text-5xl">Ready to grow your TikTok?</h2>
          <p className="mt-4 max-w-md text-paper/75">
            Applications are open to creators who go LIVE on TikTok. Tell us your handle and what you want to achieve,
            then tap the button to apply and we will be in touch.
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4 rounded-3xl bg-paper p-6 text-ink sm:p-8">
          <label className="block font-medium">
            Your TikTok handle
            <input name="handle" required maxLength={60} placeholder="@yourhandle" autoComplete="off" className={field} />
          </label>
          <label className="block font-medium">
            What do you expect to achieve when you join?
            <textarea name="goals" required maxLength={1000} rows={5} className={field} />
          </label>
          {/* Honeypot: bots fill this, people never see it */}
          <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

          <button disabled={status === "sending"} className="btn btn-primary w-full disabled:opacity-60">
            {status === "sending" ? "Opening TikTok…" : "Apply to join"}
          </button>

          <p role="status" aria-live="polite" className="min-h-6 text-sm">
            {status === "sent" && "Thanks! We have your details. Finish your application in the TikTok tab that just opened."}
            {status === "error" && (
              <span className="text-coral">
                {error} Your TikTok tab still opened, so you can finish there, or email {site.email}.
              </span>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
