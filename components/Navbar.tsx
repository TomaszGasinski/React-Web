"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Wspólny pasek nawigacji wyświetlany na górze każdej podstrony (podpięty w app/layout.tsx).
// Pozwoli jednym kliknięciem przełączać się między listami zadań.

const PAGE_TITLES: Record<string, string> = {
  "/lista-1": "Lista 1 - Formularz pobierający dane studenta",
  "/lista-2": "Lista 2 - Formularz do dodawania przedmiotów dla studenta",
  "/lista-3": "Lista 3 - Aplikacja łącząca frontend w React i backend w Next.js",
};


interface NavBtnProps {
    label: string;
    href: string;
    isActive: boolean;
}

function NavBtn({label, href, isActive}: NavBtnProps) {
    return(
        <Link href={href} className={isActive ? "tab tab-active" : "tab"}>
            {label}
        </Link>
    );
}

export default function Navbar() {
    const pathname = usePathname();

    const currentTitle = PAGE_TITLES[pathname] ?? "-";

    return(
        <header className="main-header">
          <div className="header-inner">
            <h1 className="header-title">{currentTitle}</h1>
            <nav className="header-nav">
              <NavBtn
                label="Lista 1"
                href="/lista-1"
                isActive={pathname === "/lista-1"}
              />
              <NavBtn
                label="Lista 2"
                href="/lista-2"
                isActive={pathname === "/lista-2"}
              />
              <NavBtn
                label="Lista 3"
                href="/lista-3"
                isActive={pathname === "/lista-3"}
              />
            </nav>
          </div>
        </header>
    );
}

