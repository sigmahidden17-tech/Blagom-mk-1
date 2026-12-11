"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { mainNav, routes } from "@/lib/routes";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // eslint-disable-next-line react-hooks/set-state-in-effect -- закриваємо меню після переходу
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label={open ? "Закрити меню" : "Відкрити меню"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="-ml-1 p-1"
      >
        <Icon name={open ? "close" : "menu"} />
      </button>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Головне меню"
          className="fixed inset-x-0 bottom-0 top-[96px] z-40 overflow-y-auto bg-bg-page px-4 pb-10 pt-6"
        >
          <ul className="flex flex-col">
            {[...mainNav.left, ...mainNav.right].map((item) => (
              <li key={item.href} className="border-b border-border-thin">
                <Link href={item.href} className="text-h3 flex items-center justify-between py-5">
                  {item.label}
                  <Icon name="chevron-right" className="text-text-accent" />
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={routes.instagram}
            target="_blank"
            rel="noreferrer"
            className="text-body-medium mt-8 inline-flex items-center gap-2.5 text-text-accent"
          >
            <Icon name="instagram" /> @blagom.box
          </a>
        </nav>
      )}
    </>
  );
}
