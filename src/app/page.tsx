// src/app/page.tsx
"use client";

import { useState } from "react";

const LOCATIONS = [
  "Malibu, CA",
  "Jupiter, FL",
  "Uluwatu, Bali",
  "Taghazout, Morocco",
  "Gold Coast, AUS",
  "Oahu, HI",
  "Jeffreys Bay, SA",
  "Hossegor, FR",
  "Santa Cruz, CA",
  "San Sebastián, ES",
];

export default function Home() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    location: LOCATIONS[0],
    frequency: "Weekly",
    boardType: "Shortboard",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [msg, setMsg] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email) return;
    setStatus("loading");
    setMsg("");

    try {
      const res = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source: "website" }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok)
        throw new Error(data?.error || "Request failed");
      setStatus("success");
      setMsg("You’re on the waitlist. We’ll email you when that Shack opens.");
      setForm({ ...form, name: "", email: "" });
    } catch (err: any) {
      console.error(err);
      setStatus("error");
      setMsg(err?.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <main className="flex min-h-dvh flex-col">
      {/* HERO */}
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center">
          <p className="text-xs tracking-[0.2em] text-white/70">COMING SOON</p>
          <h1 className="mt-3 text-5xl font-semibold tracking-tight">
            Shack’d
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/80">
            Your board’s home between sessions. Secure storage in iconic surf
            towns.
          </p>
          <a
            href="#reserve"
            className="mt-6 inline-block rounded-xl border border-white/20 px-5 py-3 text-sm font-medium transition hover:bg-white/10"
          >
            Reserve Your Spot
          </a>
          <div className="mt-3 text-xs text-white/60">
            This is a pre-launch waitlist. No payment collected today.
          </div>
        </div>
      </section>

      {/* EXPLAINER */}
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-6 py-12">
          <h2 className="text-2xl font-semibold text-slate-900">
            Store. Surf. Simplify.
          </h2>
          <ul className="mt-3 list-disc pl-6 text-slate-700 leading-7">
            <li>Safe 24/7 storage close to the break</li>
            <li>Monthly memberships + traveler day-passes</li>
            <li>Shower • rinse • lock • go</li>
          </ul>
        </div>
      </section>

      {/* FORM */}
      <section id="reserve" className="bg-slate-50">
        <div className="mx-auto max-w-5xl px-6 py-12">
          <h3 className="text-xl font-semibold text-slate-900">
            Join the Waitlist
          </h3>
          <p className="mt-1 text-slate-600">
            Tell us where you surf. We’ll notify you when that Shack opens.
          </p>

          <form
            onSubmit={onSubmit}
            className="mt-6 grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 md:grid-cols-2"
          >
            <div>
              <label className="text-xs text-slate-500">Name (optional)</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Kelly"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-slate-900/10"
              />
            </div>

            <div>
              <label className="text-xs text-slate-500">Email</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-slate-900/10"
              />
            </div>

            <div>
              <label className="text-xs text-slate-500">
                Preferred Shack Location
              </label>
              <select
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-slate-900/10"
              >
                {LOCATIONS.map((loc) => (
                  <option key={loc}>{loc}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-500">
                How often do you surf?
              </label>
              <select
                value={form.frequency}
                onChange={(e) =>
                  setForm({ ...form, frequency: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-slate-900/10"
              >
                <option>Weekly</option>
                <option>Monthly</option>
                <option>Seasonal</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-500">Board Type</label>
              <select
                value={form.boardType}
                onChange={(e) =>
                  setForm({ ...form, boardType: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-slate-900/10"
              >
                <option>Shortboard</option>
                <option>Longboard</option>
                <option>Fish</option>
                <option>Gun</option>
                <option>Funboard</option>
              </select>
            </div>

            <div className="flex items-end justify-end">
              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white transition disabled:opacity-60 hover:bg-slate-800"
              >
                {status === "loading"
                  ? "Submitting..."
                  : status === "success"
                  ? "Joined!"
                  : "Join Waitlist"}
              </button>
            </div>
          </form>

          {!!msg && (
            <p
              className={`mt-3 text-sm ${
                status === "error" ? "text-red-600" : "text-emerald-600"
              }`}
            >
              {msg}
            </p>
          )}

          <p className="mt-3 text-xs text-slate-500">
            By joining, you agree to receive emails about Shack’d openings and
            pilot locations.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-8 text-center text-slate-500">
        © {new Date().getFullYear()} Shack’d. All rights reserved. • v1
      </footer>
    </main>
  );
}
