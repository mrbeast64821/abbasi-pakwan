import { useEffect } from "react";

/**
 * Global idle watcher. After 5 seconds with no mouse / key / touch / scroll
 * input, sets `document.body.dataset.idle = "1"`. Any element with the
 * `.steam-on-idle` class will then fade in its anime-style steam overlay.
 *
 * Mount once at the app root.
 */
export default function IdleSteam({ idleMs = 5000 }: { idleMs?: number }) {
  useEffect(() => {
    let timer = 0;
    const wake = () => {
      if (document.body.dataset.idle === "1") {
        delete document.body.dataset.idle;
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        document.body.dataset.idle = "1";
      }, idleMs);
    };
    const events = ["mousemove", "mousedown", "keydown", "touchstart", "scroll", "wheel"] as const;
    events.forEach((ev) => window.addEventListener(ev, wake, { passive: true }));
    wake();
    return () => {
      window.clearTimeout(timer);
      events.forEach((ev) => window.removeEventListener(ev, wake));
      delete document.body.dataset.idle;
    };
  }, [idleMs]);

  return null;
}
