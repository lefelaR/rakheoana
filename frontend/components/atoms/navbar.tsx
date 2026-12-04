import Image from "next/image";
import React, { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/router";

const links = [
  { href: "/", label: "Home" },
  { href: "/stack", label: "Tech-Stack" },
  { href: "/experience", label: "Experience" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

type NavbarProps = {
  authLink: ReactNode;
};

export default function Navbar({ authLink }: NavbarProps) {
  const { pathname } = useRouter();
  const [open, setOpen] = useState(false);
  const itemClass = (href: string) =>
    pathname === href ? "nav-item active" : "nav-item";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header id="home" className="header-area">
      <div className="navigation fixed-top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <nav className="navbar navbar-expand-lg">
                <Link className="navbar-brand" href="/">
                  <Image
                    src="/images/logo.png"
                    width={100}
                    height={80}
                    alt="Rakheoana Lefela"
                    id="header-logo"
                    priority
                  />
                </Link>
                <button
                  className={open ? "navbar-toggler active" : "navbar-toggler"}
                  type="button"
                  aria-controls="navbarSupportedContent"
                  aria-expanded={open}
                  aria-label="Toggle navigation"
                  onClick={() => setOpen((current) => !current)}
                >
                  <span className="toggler-icon"></span>
                  <span className="toggler-icon"></span>
                  <span className="toggler-icon"></span>
                </button>
                <div
                  className={
                    open
                      ? "collapse navbar-collapse show"
                      : "collapse navbar-collapse"
                  }
                  id="navbarSupportedContent"
                >
                  <ul className="navbar-nav ml-auto">
                    {links.map((link) => (
                      <li className={itemClass(link.href)} key={link.href}>
                        <Link
                          className="page-scroll"
                          href={link.href}
                          onClick={() => {
                            if (pathname === link.href) setOpen(false);
                          }}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                    <li className={itemClass("/auth/signin")}>{authLink}</li>
                  </ul>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
