import { AnimatePresence, domAnimation, LazyMotion, m, useReducedMotion } from "framer-motion";
import { useId, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import { keepMenuFocus, moreNavigation, navigationKey, primaryNavigation, type MoreIcon } from "./navigation";
import RouteLink from "./RouteLink";

const easeOut = [0.22, 0.61, 0.36, 1] as const;
const easeIn = [0.42, 0, 1, 1] as const;
const desktopParents: Record<string, string> = { "/journey": "/about", "/tools": "/expertise", "/services": "/expertise" };

function bracketPath(width: number) {
  return "M 1 1 Q 1 9 9 9 H " + (width - 9) + " Q " + (width - 1) + " 9 " + (width - 1) + " 1";
}

function MenuIcon({ icon }: { icon: MoreIcon }) {
  const paths: Record<MoreIcon, string> = {
    lab: "M9 3h6M10 3v7l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3M8 15h8",
    writing: "m14 6 4 4M4 20l1-5L16 4a2.8 2.8 0 0 1 4 4L9 19l-5 1",
    certificate: "M3 9l9-5 9 5-9 5-9-5Zm4 2.2V16c3 3 7 3 10 0v-4.8M21 9v6",
    resume: "M7 3h7l5 5v12a1 1 0 0 1-1 1H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm7 0v5h5M9 12h6m-6 4h6",
  };
  return (
    <svg aria-hidden="true" className="more-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[icon]} />
    </svg>
  );
}

type MoreMenuProps = {
  id: string;
  trigger: RefObject<HTMLButtonElement | null>;
  active: string;
  reduced: boolean;
  close: () => void;
  navigate: (path: string) => void;
};

function MoreMenu({ id, trigger, active, reduced, close, navigate }: MoreMenuProps) {
  const panelRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const button = trigger.current;
    const shell = button?.closest<HTMLElement>(".site-shell");
    const wasInert = shell?.inert ?? false;
    const overflow = document.body.style.overflow;
    if (shell) shell.inert = true;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector("a")?.focus({ preventScroll: true });
    return () => {
      if (shell) shell.inert = wasInert;
      document.body.style.overflow = overflow;
      button?.focus({ preventScroll: true });
    };
  }, [trigger]);

  return (
    <div className="more-layer">
      <m.div
        className="more-backdrop"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: reduced ? 0 : .25, ease: easeOut } }}
        exit={{ opacity: 0, transition: { duration: reduced ? 0 : .2, ease: easeIn } }}
        onClick={close}
      />
      <m.section
        ref={panelRef}
        id={id}
        className="more-menu"
        role="dialog"
        aria-modal="true"
        aria-label="More navigation"
        initial={reduced ? false : { opacity: 0, y: -12, scale: .95, filter: "blur(3px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transition: { duration: reduced ? 0 : .25, ease: easeOut } }}
        exit={{ opacity: 0, y: -12, scale: .95, transition: { duration: reduced ? 0 : .2, ease: easeIn } }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            close();
          }
          keepMenuFocus(event);
        }}
      >
        {moreNavigation.map(({ label, href, icon, newTab }) => {
          const content = <><MenuIcon icon={icon} /><span className="more-link-name">{label}</span><span className="more-link-arrow" aria-hidden="true">→</span></>;
          return newTab ? (
            <a key={href} className="more-link" href={href} target="_blank" rel="noreferrer" onClick={close}>{content}</a>
          ) : (
            <RouteLink key={href} className="more-link" aria-current={active === href ? "page" : undefined} to={href} navigate={(next) => {
              close();
              navigate(next);
            }}>{content}</RouteLink>
          );
        })}
      </m.section>
    </div>
  );
}

export default function PrimaryNavigation({ path, hash, navigate }: { path: string; hash: string; navigate: (path: string) => void }) {
  const navRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const gradientId = useId();
  const reduced = useReducedMotion() === true;
  const [open, setOpen] = useState(false);
  const [bracket, setBracket] = useState<{ left: number; width: number }>();
  const route = navigationKey(path, hash);
  const moreCurrent = moreNavigation.some(({ href, newTab }) => !newTab && href === route);
  const active = moreCurrent ? "more" : desktopParents[route] ?? route;
  const movement = { duration: reduced ? 0 : .3, ease: easeOut };

  useLayoutEffect(() => {
    const nav = navRef.current;
    const item = nav?.querySelector<HTMLElement>(":scope > [data-current]");
    if (!nav || !item) {
      setBracket(undefined);
      return;
    }
    const measure = () => {
      if (!nav.offsetWidth) {
        setBracket(undefined);
        return;
      }
      const bounds = item.getBoundingClientRect();
      const left = bounds.left - nav.getBoundingClientRect().left - 8;
      const width = bounds.width + 16;
      setBracket((previous) => previous?.left === left && previous.width === width ? previous : { left, width });
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(nav);
    for (const control of nav.querySelectorAll(".nav-control")) resize.observe(control);
    return () => resize.disconnect();
  }, [active]);

  useLayoutEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    const handleSize = () => { if (!desktop.matches) setOpen(false); };
    desktop.addEventListener("change", handleSize);
    return () => desktop.removeEventListener("change", handleSize);
  }, [open]);

  return (
    <LazyMotion features={domAnimation} strict>
      <nav ref={navRef} className="desktop-nav" aria-label="Primary navigation">
        {primaryNavigation.map(({ label, href }) => (
          <RouteLink key={href} className="nav-control" to={href} navigate={navigate}
            data-current={active === href || undefined} aria-current={active === href ? (path === href ? "page" : "location") : undefined}>
            {label}
          </RouteLink>
        ))}
        <button ref={triggerRef} className="nav-control more-toggle" type="button" aria-expanded={open}
          aria-haspopup="dialog" aria-controls={open ? panelId : undefined} data-current={moreCurrent || undefined} onClick={() => setOpen(true)}>
          More<span aria-hidden="true">+</span>
        </button>
        {bracket && (
          <m.svg className="nav-bracket" aria-hidden="true" focusable="false" height={10} initial={false}
            animate={{ left: bracket.left, width: bracket.width, opacity: reduced ? .95 : [.95, .60, .95] }} transition={movement}>
            <defs>
              <linearGradient id={gradientId}>
                <stop offset="0%" className="nav-bracket-stop" />
                <stop offset="50%" className="nav-bracket-highlight" />
                <stop offset="100%" className="nav-bracket-stop" />
              </linearGradient>
            </defs>
            <m.path initial={false} animate={{ d: bracketPath(bracket.width) }} transition={movement}
              pathLength="1" fill="none" stroke={"url(#" + gradientId + ")"} strokeWidth="2" strokeLinecap="round" />
          </m.svg>
        )}
      </nav>
      {createPortal(
        <AnimatePresence>
          {open && <MoreMenu key="more" id={panelId} trigger={triggerRef} active={route} reduced={reduced} close={() => setOpen(false)} navigate={navigate} />}
        </AnimatePresence>,
        document.body,
      )}
    </LazyMotion>
  );
}
