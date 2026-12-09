import { useEffect, useRef } from "react";

export const pointerMotionQuery = "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

const finePointerQuery = "(any-hover: hover) and (any-pointer: fine)";
const cardSelector = "[data-aether-target], .focus-card, .service-card, .journey-stage";
const controls = "a[href], button:not(:disabled), summary, input:not(:disabled):not([type=hidden]), select:not(:disabled), textarea:not(:disabled), " + cardSelector;
const controlReach = 96;
const cardReach = 144;

function nearestEdge(x: number, y: number, rect: DOMRect) {
  const edgeX = Math.max(rect.left, Math.min(rect.right, x));
  const edgeY = Math.max(rect.top, Math.min(rect.bottom, y));
  if (edgeX !== x || edgeY !== y) return [edgeX, edgeY];

  const edges = [[rect.left, y], [rect.right, y], [x, rect.top], [x, rect.bottom]];
  return edges.reduce((closest, point) =>
    Math.hypot(point[0] - x, point[1] - y) < Math.hypot(closest[0] - x, closest[1] - y) ? point : closest,
  );
}

function nearbyControl(x: number, y: number, visibleTargets: ReadonlySet<Element>) {
  const hovered = document.elementFromPoint(x, y)?.closest(controls);
  let distance = Infinity;
  let point: number[] | undefined;
  let card = false;
  for (const control of visibleTargets) {
    if (!control.isConnected || control.closest("[inert]")) continue;
    const rect = control.getBoundingClientRect();
    if (!rect.width || !rect.height) continue;
    const edge = nearestEdge(x, y, rect);
    const gap = Math.hypot(edge[0] - x, edge[1] - y);
    if (gap >= distance || gap < 2) continue;
    const isCard = control.matches(cardSelector);
    if (gap > (isCard ? cardReach : controlReach)) continue;

    // Sample inside the edge to exclude targets hidden behind another surface.
    const sampleX = edge[0] + Math.sign(rect.left + rect.width / 2 - edge[0]);
    const sampleY = edge[1] + Math.sign(rect.top + rect.height / 2 - edge[1]);
    if (!control.contains(document.elementFromPoint(sampleX, sampleY))) continue;
    distance = gap;
    point = edge;
    card = isCard;
  }
  return { point, distance, card, nearControl: Boolean(hovered || point) };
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

    const media = window.matchMedia(finePointerQuery);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let position: { x: number; y: number } | undefined;
    let frame = 0;
    let pulse: Animation | undefined;
    const trackedTargets = new Set<Element>();
    const visibleTargets = new Set<Element>();

    const lowerLayer = () => {
      if (!layer.hasAttribute("popover")) return;
      if (layer.matches(":popover-open")) layer.hidePopover();
      layer.removeAttribute("popover");
    };

    function paint() {
      frame = 0;
      if (!position || !layer || !node || !line) return;
      const { x, y } = position;
      if (typeof layer.showPopover === "function" && document.querySelector("dialog:modal")) {
        if (!layer.matches(":popover-open")) {
          // A focused native document dialog is above normal stacking contexts.
          layer.popover = "manual";
          layer.showPopover();
        }
      } else {
        lowerLayer();
      }

      const connection = reducedMotion.matches ? undefined : nearbyControl(x, y, visibleTargets);
      node.style.translate = x + "px " + y + "px";
      layer.dataset.visible = "";
      layer.toggleAttribute("data-connected", connection?.nearControl ?? false);
      line.hidden = !connection?.point;
      if (connection?.point) {
        const { point, distance, card } = connection;
        line.toggleAttribute("data-card", card);
        line.style.width = distance + "px";
        line.style.transform = "translate(" + x + "px, " + y + "px) rotate(" +
          Math.atan2(point[1] - y, point[0] - x) + "rad)";
      }
    }

    const schedule = () => {
      if (position && !frame) frame = requestAnimationFrame(paint);
    };
    const intersections = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && trackedTargets.has(entry.target)) visibleTargets.add(entry.target);
        else visibleTargets.delete(entry.target);
      }
      schedule();
    });
    const syncTargets = () => {
      const current = new Set(document.querySelectorAll(controls));
      for (const target of trackedTargets) {
        if (current.has(target)) continue;
        intersections.unobserve(target);
        trackedTargets.delete(target);
        visibleTargets.delete(target);
      }
      for (const target of current) {
        if (trackedTargets.has(target)) continue;
        trackedTargets.add(target);
        intersections.observe(target);
      }
    };
    const mutations = new MutationObserver((entries) => {
      if (entries.every((entry) => layer.contains(entry.target))) return;
      if (!reducedMotion.matches) syncTargets();
      schedule();
    });
    const hide = () => {
      position = undefined;
      cancelAnimationFrame(frame);
      frame = 0;
      delete layer.dataset.visible;
      lowerLayer();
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
      if (reducedMotion.matches || !position || event.detail === 0 || !(event.target instanceof Element) ||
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
      mutations.disconnect();
      intersections.disconnect();
      trackedTargets.clear();
      visibleTargets.clear();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("blur", hide);
      document.removeEventListener("visibilitychange", hide);
      document.removeEventListener("click", click, true);
      hide();
    };
    const sync = () => {
      const previousPosition = position;
      removeListeners();
      if (!media.matches) return;
      position = previousPosition;
      if (!reducedMotion.matches) syncTargets();
      mutations.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["disabled", "hidden", "inert", "open"],
      });
      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("pointerdown", move, { passive: true });
      window.addEventListener("pointerout", leave, { passive: true });
      window.addEventListener("scroll", schedule, { capture: true, passive: true });
      window.addEventListener("resize", schedule, { passive: true });
      window.addEventListener("blur", hide);
      document.addEventListener("visibilitychange", hide);
      document.addEventListener("click", click, true);
      schedule();
    };
    sync();
    media.addEventListener("change", sync);
    reducedMotion.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      reducedMotion.removeEventListener("change", sync);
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
