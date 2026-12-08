import { useEffect, useRef } from "react";
import { pointerMotionQuery } from "./AetherPointer";

const nodes = [
  { x: 4, y: 9 }, { x: 22, y: 14 }, { x: 39, y: 5 }, { x: 55, y: 23 },
  { x: 75, y: 10 }, { x: 92, y: 19 }, { x: 63, y: 56 }, { x: 49, y: 79 },
  { x: 73, y: 90 }, { x: 96, y: 87 }, { x: 24, y: 94 }, { x: 8, y: 74 },
] as const;
const edges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [3, 6], [6, 7], [7, 8], [8, 9], [7, 10], [10, 11], [11, 0]];

export default function HeroNetwork() {
  const networkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const network = networkRef.current;
    const hero = network?.parentElement;
    if (!network || !hero) return;

    const media = window.matchMedia(pointerMotionQuery);
    const dots = network.querySelectorAll<HTMLSpanElement>(".hero-network-node");
    const lines = network.querySelectorAll<SVGLineElement>("line");
    let active = -1;
    let frame = 0;
    let x = 0;
    let y = 0;

    const highlight = (next: number) => {
      if (next === active) return;
      dots[active]?.classList.remove("is-linked");
      active = next;
      dots[active]?.classList.add("is-linked");
      lines.forEach((line, index) => line.classList.toggle("is-linked", edges[index].includes(active)));
      hero.toggleAttribute("data-node-linked", active !== -1);
    };
    const clear = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      highlight(-1);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        clear();
        return;
      }
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = network.getBoundingClientRect();
        let nearest = -1;
        let radius = 132;
        nodes.forEach((node, index) => {
          const distance = Math.hypot(rect.left + rect.width * node.x / 100 - x, rect.top + rect.height * node.y / 100 - y);
          if (distance < radius) {
            radius = distance;
            nearest = index;
          }
        });
        highlight(nearest);
      });
    };
    const sync = () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", clear);
      clear();
      if (!media.matches) return;
      hero.addEventListener("pointermove", move, { passive: true });
      hero.addEventListener("pointerleave", clear);
    };
    sync();
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", clear);
      clear();
    };
  }, []);

  return (
    <div ref={networkRef} className="hero-network" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        {edges.map(([from, to], index) => (
          <line key={from + "-" + to} x1={nodes[from].x} y1={nodes[from].y} x2={nodes[to].x} y2={nodes[to].y} pathLength="1" style={{ animationDelay: (index % 4) * 80 + "ms" }} />
        ))}
      </svg>
      {nodes.map(({ x, y }) => <span key={x + "-" + y} className="hero-network-node" style={{ left: x + "%", top: y + "%" }} />)}
    </div>
  );
}
