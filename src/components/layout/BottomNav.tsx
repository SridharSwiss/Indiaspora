"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTr } from "@/lib/i18n/client";
import { Home, CalendarDays, UtensilsCrossed, Users, Globe, Newspaper } from "lucide-react";

const TABS = [
  { label: "Home",      href: "/",          icon: Home },
  { label: "Events",    href: "/events",     icon: CalendarDays },
  { label: "News",      href: "/news",       icon: Newspaper },
  { label: "Food",      href: "/food",       icon: UtensilsCrossed },
  { label: "Groups", href: "/community",  icon: Users },
  { label: "Explore",   href: "/cities",     icon: Globe },
];

export default function BottomNav() {
  const pathname = usePathname();
  const { tr, href: lh } = useTr();
  if (pathname.startsWith("/admin")) return null;
  return (
    <>
      {/* spacer so content isn't hidden behind bar */}
      <div className="lg:hidden" style={{ height: 72 }} aria-hidden />

      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-50"
        aria-label={tr("Main mobile navigation")}
        style={{
          background: "var(--glass-bg)",
          borderTop: "1px solid var(--glass-border)",
          backdropFilter: "blur(24px) saturate(1.4)",
          WebkitBackdropFilter: "blur(24px) saturate(1.4)",
          paddingBottom: "env(safe-area-inset-bottom, 0px)",
        }}
      >
        <ul
          role="list"
          style={{
            display: "flex", listStyle: "none", margin: 0, padding: "6px 4px 4px",
          }}
        >
          {TABS.map(({ label, href, icon: Icon }) => {
            const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
            return (
              <li key={href} style={{ flex: 1, minWidth: 0 }}>
                <Link
                  href={lh(href)}
                  aria-current={active ? "page" : undefined}
                  style={{
                    display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
                    padding: "6px 2px",
                    borderRadius: 10,
                    textDecoration: "none",
                    color: active ? "var(--in)" : "var(--text-3)",
                    transition: "color 0.15s",
                  }}
                >
                  <span
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "center",
                      width: 36, height: 28, borderRadius: 8,
                      background: active ? "var(--in-bg)" : "transparent",
                      transition: "background 0.15s",
                    }}
                  >
                    <Icon style={{ width: 18, height: 18 }} strokeWidth={active ? 2.2 : 1.8} />
                  </span>
                  <span
                    style={{
                      // Scales down on very narrow screens so long labels never break mid-word at 320px
                      fontSize: "clamp(8.5px, 2.8vw, 10px)", fontWeight: active ? 700 : 500,
                      letterSpacing: "0.01em",
                      whiteSpace: "nowrap", wordBreak: "keep-all", overflowWrap: "normal",
                      maxWidth: "100%", overflow: "hidden", textOverflow: "ellipsis",
                      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                    }}
                  >
                    {tr(label)}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
