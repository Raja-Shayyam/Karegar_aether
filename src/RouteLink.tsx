import type { ComponentPropsWithoutRef } from "react";

type Props = Omit<ComponentPropsWithoutRef<"a">, "href" | "onClick"> & {
  to: string;
  navigate: (path: string) => void;
};

export default function RouteLink({ to, navigate, children, ...props }: Props) {
  return (
    <a {...props} href={to} onClick={(event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigate(to);
    }}>
      {children}
    </a>
  );
}
