"use client";

import { useSyncExternalStore } from "react";
import { Bell, Check, CheckCheck, Moon, Sun, ArrowUpRight } from "lucide-react";
import { Popover } from "radix-ui";
import { go, useDemo } from "@/lib/demo";

const themeKey = "struktur-theme";
function subscribeTheme(update: () => void) {
  const observer = new MutationObserver(update);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
export function restoreTheme() {
  try { document.documentElement.dataset.theme = localStorage.getItem(themeKey) === "dark" ? "dark" : "light"; } catch { /* storage unavailable */ }
}
export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribeTheme, () => document.documentElement.dataset.theme === "dark", () => false);
  return <div className="themeBar"><button type="button" className="themeSwitch" aria-pressed={dark} onClick={() => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(themeKey, next); } catch { /* preference remains for the session */ }
  }}>{dark ? <Sun /> : <Moon />} {dark ? "Açıq rejim" : "Tünd rejim"}</button></div>;
}

export function Notifications({ merchant = false }: { merchant?: boolean }) {
  const { data, inbox, all, save } = useDemo();
  const read = data.readNotifications;
  const entries = (merchant ? inbox : data.requests.filter(r => r.reply)).map(r => {
    const p = all.find(x => x.id === r.id);
    return {
      key: merchant ? `shop:${data.sid}:${r.no}` : `buyer:${r.no}:reply`,
      to: merchant ? `S06/${r.no}` : `C10/${r.no}`,
      title: merchant ? "Yeni sorğu" : "Mağazadan cavab gəldi",
      text: merchant ? `${p?.name || "Məhsul"} · ${r.question}` : `${p?.shop || "Mağaza"} · ${p?.name || "Məhsul"}`,
      date: merchant ? r.date : r.reply?.date,
      no: r.no,
    };
  }).sort((a,b) => b.no - a.no);
  const unread = entries.filter(n => !read.includes(n.key));
  function mark(keys: string[]) { return save({ readNotifications: [...new Set([...read, ...keys])] }); }
  return <Popover.Root>
    <Popover.Trigger className="notificationTrigger" aria-label={`Bildirişlər${unread.length ? ` (${unread.length} oxunmamış)` : ""}`} title="Bildirişlər">
      <Bell />{!!unread.length && <b>{unread.length}</b>}
    </Popover.Trigger>
    <Popover.Portal><Popover.Content className="notificationPanel" align="end" sideOffset={10} collisionPadding={12}>
      <div className="notificationHead"><h2>Bildirişlər</h2>{!!unread.length && <button onClick={() => mark(unread.map(n => n.key))}><CheckCheck /> Hamısını oxu</button>}</div>
      <div className="notificationList">
        {!entries.length && <div className="notificationEmpty"><Bell /><p>Hələ bildiriş yoxdur.</p></div>}
        {entries.map(n => <Popover.Close asChild key={n.key}><button className="notificationItem" data-unread={!read.includes(n.key)} onClick={() => { mark([n.key]); go(n.to); }}>
          <span className="notificationStatus">{read.includes(n.key) ? <Check /> : <span />}</span><span><strong>{n.title}</strong><span>{n.text}</span><small>{n.date} · #{n.no}</small></span><ArrowUpRight />
        </button></Popover.Close>)}
      </div>
    </Popover.Content></Popover.Portal>
  </Popover.Root>;
}
