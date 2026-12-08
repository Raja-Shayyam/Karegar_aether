import { useLayoutEffect, useRef } from "react";

const primary = [["Home", "/"], ["Journey", "/journey"], ["Skills", "/expertise"], ["Tools", "/tools"], ["Work", "/work"]];
const more = [["Services", "/services"], ["Achievements", "/achievements"], ["Aether Lab", "/aether-lab"], ["About", "/about"], ["Contact", "/contact"]];

export default function PrimaryNavigation({ path, navigate }: { path: string; navigate: (path: string) => void }) {
  const navRef = useRef<HTMLElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);
  const isCurrent = (route: string) => path === route || (route === "/work" && path.startsWith("/work/"));

  const moveUnderline = (target?: Element | null) => {
    const nav = navRef.current;
    const underline = underlineRef.current;
    if (!nav || !underline) return;
    const control = target?.closest("a, summary");
    const item = control?.closest("details")?.querySelector("summary") ?? control ??
      nav.querySelector(":scope > a[aria-current], details[data-current] > summary");
    const visible = Boolean(item && nav.offsetWidth);
    underline.toggleAttribute("data-visible", visible);
    if (!visible || !item) return;
    const bounds = item.getBoundingClientRect();
    underline.style.setProperty("--underline-position", (bounds.left - nav.getBoundingClientRect().left) + "px");
    underline.style.setProperty("--underline-width", bounds.width + "px");
  };

  useLayoutEffect(() => {
    moveUnderline();
    const nav = navRef.current;
    if (!nav) return;
    const resize = new ResizeObserver(() => moveUnderline());
    resize.observe(nav);
    return () => resize.disconnect();
  }, [path]);

  return (
    <nav
      ref={navRef}
      className="desktop-nav"
      aria-label="Primary navigation"
      onPointerOver={(event) => { if (event.pointerType === "mouse" && event.target instanceof Element) moveUnderline(event.target); }}
      onPointerLeave={() => moveUnderline(navRef.current?.querySelector(":focus-visible"))}
      onFocus={(event) => moveUnderline(event.target)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) moveUnderline(); }}
    >
      {primary.map(([label, route]) => (
        <a
          className={isCurrent(route) ? "active" : undefined}
          aria-current={isCurrent(route) ? "page" : undefined}
          key={route}
          href={route}
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            navigate(route);
          }}
        >{label}</a>
      ))}
      <details className="more-menu" data-current={more.some(([, route]) => isCurrent(route)) || undefined}>
        <summary>More <span>+</span></summary>
        <div>
          {more.map(([label, route]) => (
            <a
              className={isCurrent(route) ? "active" : undefined}
              aria-current={isCurrent(route) ? "page" : undefined}
              key={route}
              href={route}
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                event.currentTarget.closest("details")?.removeAttribute("open");
                navigate(route);
              }}
            >{label}</a>
          ))}
        </div>
      </details>
      <span className="nav-underline" ref={underlineRef} aria-hidden="true" />
    </nav>
  );
}
