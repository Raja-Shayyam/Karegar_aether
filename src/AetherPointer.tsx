import { useEffect, useRef } from "react";

export const pointerMotionQuery = "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

const controls = "a[href], button:not(:disabled), summary, input:not(:disabled):not([type=hidden]), select:not(:disabled), textarea:not(:disabled), [data-aether-target]";
const reach = 24;
const samples = [[0, 0], [reach, 0], [-reach, 0], [0, reach], [0, -reach]];

function nearestEdge(x: number, y: number, rect: DOMRect) {
  const edgeX = Math.max(rect.left, Math.min(rect.right, x));
  const edgeY = Math.max(rect.top, Math.min(rect.bottom, y));
  if (edgeX !== x || edgeY !== y) return [edgeX, edgeY];

  const edges = [[rect.left, y], [rect.right, y], [x, rect.top], [x, rect.bottom]];
  return edges.reduce((closest, point) =>
    Math.hypot(point[0] - x, point[1] - y) < Math.hypot(closest[0] - x, closest[1] - y) ? point : closest,
  );
}

function nearbyControl(x: number, y: number) {
  let distance = Infinity;
  let point: number[] | undefined;
  for (const [offsetX, offsetY] of samples) {
    const control = document.elementFromPoint(x + offsetX, y + offsetY)?.closest(controls);
    if (!control) continue;
    const edge = nearestEdge(x, y, control.getBoundingClientRect());
    const gap = Math.hypot(edge[0] - x, edge[1] - y);
    if (gap < distance) {
      distance = gap;
      point = edge;
    }
  }
  return { point, distance, onControl: Boolean(document.elementFromPoint(x, y)?.closest(controls)) };
}

export default function AetherPointer() {
  const layerRef = useRef<HTMLDivElement>(null);
  const nodeRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const rippleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const node = nodeRef.current;
    const line = lineRef.current;
    const ripple = rippleRef.current;
    if (!layer || !node || !line || !ripple) return;

    const media = window.matchMedia(pointerMotionQuery);
    let position: { x: number; y: number } | undefined;
    let frame = 0;
    let pulse: Animation | undefined;

    function paint() {
      frame = 0;
      if (!position || !layer || !node || !line) return;
      const { x, y } = position;
      const { point, distance, onControl } = nearbyControl(x, y);
      const connect = point && distance >= 2 && distance <= reach;
      node.style.translate = x + "px " + y + "px";
      layer.dataset.visible = "";
      layer.toggleAttribute("data-connected", onControl || distance <= reach);
      line.hidden = !connect;
      if (connect) {
        line.style.width = distance + "px";
        line.style.transform = "translate(" + x + "px, " + y + "px) rotate(" +
          Math.atan2(point[1] - y, point[0] - x) + "rad)";
      }
    }

    const schedule = () => {
      if (position && !frame) frame = requestAnimationFrame(paint);
    };
    const hide = () => {
      position = undefined;
      cancelAnimationFrame(frame);
      frame = 0;
      delete layer.dataset.visible;
      pulse?.cancel();
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        hide();
        return;
      }
      position = { x: event.clientX, y: event.clientY };
      schedule();
    };
    const leave = (event: PointerEvent) => {
      if (!event.relatedTarget) hide();
    };
    const click = (event: MouseEvent) => {
      if (!position || event.detail === 0 || !(event.target instanceof Element) ||
          !event.target.closest("[data-aether-ripple]")) return;
      if (event instanceof PointerEvent && event.pointerType !== "mouse") return;
      pulse?.cancel();
      ripple.style.left = event.clientX + "px";
      ripple.style.top = event.clientY + "px";
      pulse = ripple.animate(
        [{ scale: .4, opacity: .45 }, { scale: 2.25, opacity: 0 }],
        { duration: 300, easing: "cubic-bezier(0.22, 0.61, 0.36, 1)" },
      );
    };

    const removeListeners = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("scroll", schedule, true);
      window.removeEventListener("blur", hide);
      window.removeEventListener("keydown", hide);
      document.removeEventListener("visibilitychange", hide);
      document.removeEventListener("click", click, true);
      hide();
    };
    const sync = () => {
      removeListeners();
      if (!media.matches) return;
      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("pointerdown", move, { passive: true });
      window.addEventListener("pointerout", leave, { passive: true });
      window.addEventListener("scroll", schedule, { capture: true, passive: true });
      window.addEventListener("blur", hide);
      window.addEventListener("keydown", hide);
      document.addEventListener("visibilitychange", hide);
      document.addEventListener("click", click, true);
    };
    sync();
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      removeListeners();
    };
  }, []);

  return (
    <div ref={layerRef} className="aether-pointer-layer" aria-hidden="true">
      <span ref={lineRef} className="aether-pointer-line" hidden />
      <span ref={nodeRef} className="aether-pointer"><i /></span>
      <span ref={rippleRef} className="aether-ripple" />
    </div>
  );
}
