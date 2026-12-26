"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useTr } from "@/lib/i18n/client";
import { BOT } from "@/lib/chat/bot";
import BotMark from "./BotMark";
import "./chat.css";

// Only the button is part of the page's first load; the conversation panel is fetched when it is opened.
const ChatPanel = dynamic(() => import("./ChatPanel"), { ssr: false });
const HIDDEN = ["/admin", "/login", "/reset-password", "/gated-preview"];

export default function ChatLauncher() {
  const { tr } = useTr();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("chat-open", open);
    return () => document.documentElement.classList.remove("chat-open");
  }, [open]);
  const close = useCallback(() => { setOpen(false); window.setTimeout(() => btn.current?.focus(), 0); }, []);

  if (HIDDEN.some((p) => pathname === p || pathname.startsWith(p + "/"))) return null;
  return (
    <>
      <button ref={btn} type="button" className="cb-launch" aria-haspopup="dialog" aria-expanded={open} aria-label={tr("Ask {bot}, the Indiaspora assistant", { bot: BOT })}
        onPointerEnter={() => { import("./ChatPanel"); }} onClick={() => { setLoaded(true); setOpen(true); }}>
        <BotMark size={42} />
        <span className="cb-launch-label">{tr("Ask {bot}", { bot: BOT })}</span>
      </button>
      {loaded && <ChatPanel open={open} onClose={close} />}
    </>
  );
}
