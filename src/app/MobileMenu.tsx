"use client";

import { useRef } from "react";

type Item = { label: string; href: string };

/** Native <details> disclosure; the only script closes it after a link is chosen. */
export default function MobileMenu({ items, label = "Menu" }: { items: Item[]; label?: string }) {
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <details className="fd-menu" ref={ref}>
      <summary aria-label={label}>
        <span className="fd-menu-label">{label}</span>
        <span className="fd-menu-icon" aria-hidden="true" />
      </summary>
      <nav aria-label={label}>
        <ul>
          {items.map((n) => (
            <li key={n.href}>
              <a href={n.href} onClick={() => ref.current?.removeAttribute("open")}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
