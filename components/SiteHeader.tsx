"use client";
// Top bar (logo, desktop nav, stars, profile menu) and persistent bottom dock across all screen sizes.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/lib/store";
import { ChangeNameLink, VisitorGreeting, useVisitorName } from "./NameGate";
import { rankFor } from "@/lib/learning";
import { addDaysISO, todayISO } from "@/lib/dates";

const NAV = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/topics", label: "Topics", icon: "📚" },
  { href: "/cram", label: "Cram", icon: "🚨" },
  { href: "/watch", label: "Watch", icon: "🎬" },
  { href: "/episodes", label: "Sitcom", icon: "📺" },
  { href: "/daily", label: "Daily 5", icon: "🎯" },
  { href: "/review", label: "Review", icon: "🔁" },
  { href: "/progress", label: "Progress", icon: "📈" },
];

const DESKTOP_NAV = [
  { href: "/topics", label: "Topics" },
  { href: "/cram", label: "🚨 Cram" },
  { href: "/watch", label: "🎬 Watch" },
  { href: "/episodes", label: "📺 Sitcom" },
  { href: "/formulas", label: "🎯 Exam Vault" },
  { href: "/exam", label: "📝 Mocks" },
  { href: "/daily", label: "Daily 5" },
  { href: "/review", label: "Review" },
];

function active(path: string, href: string) {
  return href === "/" ? path === "/" : path.startsWith(href);
}

export function SiteHeader() {
  const { data, activeProfile, mode, account, accountsAvailable, switchProfile, logout, leaveGuest } = useStore();
  const path = usePathname() ?? "/";
  const visitorName = useVisitorName();
  const shownName = activeProfile?.name ?? visitorName ?? "Learner";
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === path;
  const menuRef = useRef<HTMLDivElement>(null);
  const { rank } = rankFor(data.stars);
  const streak = data.streak;
  const streakLive = streak.count > 1 && (streak.last === todayISO() || streak.last === addDaysISO(-1));

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpenAt(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenAt(null);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="no-print sticky top-0 z-30 border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex h-6 max-w-5xl items-end gap-2 px-4 sm:hidden">
        <VisitorGreeting name={activeProfile?.name} changeable={mode === "guest"} className="text-xs text-ink-2" />
        {mode === "guest" ? <ChangeNameLink /> : null}
      </div>
      <div className="mx-auto flex h-14 max-w-5xl items-center gap-2.5 px-4">
        <Link href="/" className="flex items-center gap-2 font-black tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-brand-2 text-lg text-white" aria-hidden>
            π
          </span>
          <span className="hidden sm:inline">IGCSE Maths <span className="text-xs font-extrabold text-brand">4MA1</span></span>
        </Link>
        <VisitorGreeting name={activeProfile?.name} changeable={mode === "guest"} className="hidden text-sm text-ink-2 sm:inline-block sm:max-w-[9rem] lg:max-w-[7rem]" />

        <nav className="ml-2 hidden items-center gap-1 lg:flex" aria-label="Main">
          {DESKTOP_NAV.map((n) => (
            <Link key={n.href} href={n.href} className={`rounded-lg px-2.5 py-1.5 text-sm font-bold ${active(path, n.href) ? "bg-brand-soft text-brand" : "text-ink-2 hover:bg-surface-2"}`}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link href="/watch" className="chip border-brand/30 bg-brand-soft text-brand text-xs sm:text-sm lg:hidden" title="Watch Hub">
            🎬 <span className="hidden sm:inline">Watch</span>
          </Link>
          <Link href="/episodes" className="chip border-brand/30 bg-brand-soft text-brand text-xs sm:text-sm lg:hidden" title="Sitcom Episodes">
            📺 <span className="hidden sm:inline">Sitcom</span>
          </Link>
          <Link href="/progress" className="chip text-sm" title={`${rank.name} · ${data.stars} stars`}>
            ⭐ {data.stars}
          </Link>

          {streakLive ? (
            <span className="chip hidden text-sm sm:inline-flex" title="Days in a row">
              🔥 {streak.count}
            </span>
          ) : null}

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setOpenAt(open ? null : path)}
              aria-expanded={open}
              aria-haspopup="menu"
              aria-label={`${shownName} menu`}
              className="flex h-10 items-center gap-1 rounded-xl px-2 hover:bg-surface-2"
            >
              <span className="text-2xl" aria-hidden>
                {activeProfile?.avatar ?? "🌟"}
              </span>
            </button>

            {open ? (
              <div role="menu" className="card absolute right-0 top-12 z-40 w-64 p-2 text-sm">
                <div className="px-3 py-2 text-xs text-ink-2">
                  {mode === "guest" ? `${shownName} — saved automatically on this device` : `${account?.name ?? ""} family`}
                </div>
                <Link role="menuitem" href="/cram" className="block rounded-lg px-3 py-2 font-bold text-bad hover:bg-surface-2">
                  🚨 Custom Exam Cram Sheet
                </Link>
                <Link role="menuitem" href="/formulas" className="block rounded-lg px-3 py-2 font-bold text-brand hover:bg-surface-2">
                  🎯 Exam Traps &amp; Formula Vault
                </Link>
                <Link role="menuitem" href="/exam" className="block rounded-lg px-3 py-2 font-bold hover:bg-surface-2">
                  📝 4MA1 Higher Mock Papers
                </Link>
                <Link role="menuitem" href="/episodes" className="block rounded-lg px-3 py-2 hover:bg-surface-2">
                  📺 Sitcom TV Hub
                </Link>
                <Link role="menuitem" href="/shorts" className="block rounded-lg px-3 py-2 hover:bg-surface-2">
                  📱 Concept Shorts
                </Link>
                <Link role="menuitem" href="/skills" className="block rounded-lg px-3 py-2 hover:bg-surface-2">
                  🧩 Skills &amp; mastery map
                </Link>
                <Link role="menuitem" href="/sprint" className="block rounded-lg px-3 py-2 hover:bg-surface-2">
                  ⚡ 60s Fluency sprint
                </Link>
                {mode === "cloud" ? (
                  <>
                    <hr className="my-1 border-line" />
                    <Link role="menuitem" href="/parent" className="block rounded-lg px-3 py-2 hover:bg-surface-2">
                      👨‍👩‍👧 Parent dashboard
                    </Link>
                    {account && account.profiles.length > 1 ? (
                      <button role="menuitem" type="button" className="block w-full rounded-lg px-3 py-2 text-left hover:bg-surface-2" onClick={switchProfile}>
                        🔄 Switch learner
                      </button>
                    ) : null}
                    <button role="menuitem" type="button" className="block w-full rounded-lg px-3 py-2 text-left hover:bg-surface-2" onClick={() => void logout()}>
                      🚪 Sign out
                    </button>
                  </>
                ) : null}
                {mode === "guest" ? (
                  <>
                    <hr className="my-1 border-line" />
                    <div onClick={() => setOpenAt(null)}>
                      <ChangeNameLink className="block w-full rounded-lg px-3 py-2 text-left hover:bg-surface-2">✏️ Change name ({shownName})</ChangeNameLink>
                    </div>
                  </>
                ) : null}
                {mode !== "cloud" && accountsAvailable ? (
                  <>
                    <button role="menuitem" type="button" className="block w-full rounded-lg px-3 py-2 text-left hover:bg-surface-2" onClick={leaveGuest}>
                      ☁️ Sign in / create account
                    </button>
                  </>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}

export function MobileNav() {
  const path = usePathname() ?? "/";

  return (
    <nav className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur" aria-label="Bottom dock">
      <div className="mx-auto grid max-w-4xl grid-cols-8 px-0.5 sm:px-1">
        {NAV.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className={`flex min-w-0 flex-col items-center justify-center gap-0.5 py-2 text-[10px] leading-tight font-bold whitespace-nowrap sm:text-xs ${active(path, n.href) ? "text-brand" : "text-ink-2"}`}
            aria-current={active(path, n.href) ? "page" : undefined}
          >
            <span className="text-lg leading-none sm:text-xl" aria-hidden>
              {n.icon}
            </span>
            <span>{n.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
