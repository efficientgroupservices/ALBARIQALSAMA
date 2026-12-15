"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { company } from "@/data/company";
import { serviceLinks } from "@/data/services";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { SocialIcon } from "./SocialIcon";

/** Slim bar above the header: contact details and social profiles. It scrolls away; the header stays. */
function TopBar() {
  if (!company.phone && !company.email && company.social.length === 0) return null;
  return (
    <div className="topbar">
      <div className="wrap topbar__bar">
        <ul className="topbar__contact">
          {company.phone && (
            <li>
              <a href={`tel:${company.phone.replace(/[^\d+]/g, "")}`}>
                <Icon name="phone" size={16} />
                {company.phone}
              </a>
            </li>
          )}
          {company.email && (
            <li className="topbar__email">
              <a href={`mailto:${company.email}`}>
                <Icon name="mail" size={16} />
                {company.email}
              </a>
            </li>
          )}
          {company.hours && (
            <li className="topbar__hours">
              <Icon name="clock" size={16} />
              {company.hours}
            </li>
          )}
        </ul>
        {company.social.length > 0 && (
          <ul className="topbar__social" aria-label="Social media">
            {company.social.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${company.shortName} on ${s.name} (opens in a new tab)`}
                  title={s.name}
                >
                  <SocialIcon name={s.name} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

const before = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
];
const after = [
  { name: "Industries", href: "/industries" },
  { name: "Careers", href: "/careers" },
  { name: "Contact Us", href: "/contact" },
];

export function Header() {
  // "/about/" and "/about" are the same page.
  const pathname = usePathname().replace(/(.)\/$/, "$1");
  const [menu, setMenu] = useState(false);
  const [services, setServices] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const servicesButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenu(false);
    setServices(false);
  }, [pathname]);

  useEffect(() => {
    if (!menu && !services) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (services) {
        setServices(false);
        servicesButton.current?.focus();
      } else {
        setMenu(false);
        menuButton.current?.focus();
      }
    };
    const onPress = (e: PointerEvent) => {
      if (header.current?.contains(e.target as Node)) return;
      setMenu(false);
      setServices(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPress);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPress);
    };
  }, [menu, services]);

  const close = () => {
    setMenu(false);
    setServices(false);
  };

  const item = (link: { name: string; href: string }) => (
    <li key={link.href}>
      <Link href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={close}>
        {link.name}
      </Link>
    </li>
  );

  return (
    <>
      <TopBar />
      <header className="header" ref={header}>
        <div className="wrap header__bar">
          <Link href="/" className="header__logo" aria-label="ALBARIQ ALSAMA, home" onClick={close}>
            <Logo />
          </Link>

          <button
            ref={menuButton}
            type="button"
            className="header__toggle"
            aria-expanded={menu}
            aria-controls="main-nav"
            onClick={() => setMenu(!menu)}
          >
            <Icon name={menu ? "cross" : "menu"} />
            <span>{menu ? "Close" : "Menu"}</span>
          </button>

          <nav id="main-nav" className={menu ? "nav nav--open" : "nav"} aria-label="Main">
            <ul className="nav__list">
              {before.map(item)}
              <li
                className={services ? "nav__group nav__group--open" : "nav__group"}
                onPointerEnter={(e) => e.pointerType === "mouse" && !menu && setServices(true)}
                onPointerLeave={(e) => e.pointerType === "mouse" && !menu && setServices(false)}
              >
                <button
                  ref={servicesButton}
                  type="button"
                  className={pathname.startsWith("/services") ? "nav__parent is-current" : "nav__parent"}
                  aria-expanded={services}
                  aria-controls="services-menu"
                  onClick={(e) => {
                    // On desktop the pointer has already opened the menu; only the keyboard toggles it.
                    if (menu || e.detail === 0 || !services) setServices(!services);
                  }}
                >
                  Services
                  <Icon name="chevron" size={16} />
                </button>
                <ul id="services-menu" className="nav__menu">
                  <li>
                    <Link href="/services" aria-current={pathname === "/services" ? "page" : undefined} onClick={close}>
                      All services
                    </Link>
                  </li>
                  {serviceLinks.map(item)}
                </ul>
              </li>
              {after.map(item)}
            </ul>
            <Link href="/contact#request" className="button header__cta" onClick={close}>
              Request a Service
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
