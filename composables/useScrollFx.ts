import { onBeforeUnmount, onMounted } from "vue";

/**
 * Scroll-linked effects. Marks how far each [data-fx] element has travelled as CSS variables
 * (0 to 1) and leaves the look to CSS. Measured elements must not be transformed themselves,
 * or their own movement would feed back into the measurement.
 *
 *   pin    --p while a tall track scrolls past its sticky child, plus --v (speed)
 *   enter  --p as the top edge moves up through the lower part of the screen
 *   panel  --p as "enter", plus --g as the bottom edge comes into view
 */
type Item = { el: HTMLElement; kind: string; now: number[]; to: number[] };

const clamp = (n: number) => Math.min(1, Math.max(0, n));

export function useScrollFx() {
  let items: Item[] = [];
  let bar: HTMLElement | null = null;
  let raf = 0;
  let last = 0;

  const measure = (item: Item, vh: number) => {
    const { top, bottom, height } = item.el.getBoundingClientRect();
    if (item.kind === "pin") {
      // The child can be taller than a phone screen, so use its height rather than the screen's.
      const travel = height - (item.el.firstElementChild as HTMLElement).offsetHeight;
      item.to = [clamp(-top / (travel > 80 ? travel : height))];
    } else if (item.kind === "panel") {
      item.to = [clamp((vh - top) / (vh * 0.7)), clamp((vh * 1.6 - bottom) / (vh * 0.6))];
    } else {
      item.to = [clamp((vh * 0.92 - top) / (vh * 0.6))];
    }
  };

  const write = (item: Item, speed: number) => {
    const { style } = item.el;
    style.setProperty("--p", item.now[0].toFixed(4));
    if (item.kind === "panel") style.setProperty("--g", item.now[1].toFixed(4));
    if (item.kind === "pin") style.setProperty("--v", speed.toFixed(3));
  };

  const frame = (time: number) => {
    const dt = Math.min(64, last ? time - last : 16);
    last = time;
    const vh = window.innerHeight;
    const ease = 1 - Math.exp(-dt / 90);
    const max = document.documentElement.scrollHeight - vh;
    const page = clamp(window.scrollY / Math.max(1, max));

    for (const item of items) measure(item, vh);
    bar?.style.setProperty("transform", `scaleX(${page.toFixed(4)})`);

    let moving = false;
    for (const item of items) {
      const before = item.now[0];
      let changed = false;
      item.now = item.to.map((to, i) => {
        const now = item.now[i];
        if (now === to) return now;
        changed = true;
        return Math.abs(to - now) < 0.0005 ? to : now + (to - now) * ease;
      });
      if (!changed) continue;
      const settled = item.now.every((n, i) => n === item.to[i]);
      write(item, settled ? 0 : Math.max(-1, Math.min(1, ((item.now[0] - before) / dt) * 700)));
      moving = true;
    }
    raf = moving ? requestAnimationFrame(frame) : 0;
    if (!moving) last = 0;
  };

  const wake = () => {
    if (!raf) raf = requestAnimationFrame(frame);
  };

  let motion: MediaQueryList | undefined;
  let resizeIo: ResizeObserver | undefined;

  const start = () => {
    stop();
    if (motion?.matches) return;
    bar = document.querySelector("[data-fx-bar]");
    items = [...document.querySelectorAll<HTMLElement>("[data-fx]")].map((el) => {
      const item: Item = { el, kind: el.dataset.fx ?? "enter", now: [], to: [] };
      measure(item, window.innerHeight);
      item.now = [...item.to];
      write(item, 0);
      return item;
    });
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    resizeIo = new ResizeObserver(wake);
    resizeIo.observe(document.body);
    wake();
  };

  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    last = 0;
    window.removeEventListener("scroll", wake);
    window.removeEventListener("resize", wake);
    resizeIo?.disconnect();
    for (const { el } of items) ["--p", "--g", "--v"].forEach((name) => el.style.removeProperty(name));
    items = [];
  };

  onMounted(() => {
    motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    motion.addEventListener("change", start);
    start();
  });

  onBeforeUnmount(() => {
    motion?.removeEventListener("change", start);
    stop();
  });
}
