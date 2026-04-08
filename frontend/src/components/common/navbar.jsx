"use client";

import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

function OcLogo() {
  return (
    <svg
      width="36"
      height="35"
      viewBox="0 0 151 149"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M75.512,146.142c-4.754,1.798 -9.913,2.783 -15.312,2.783l-16.975,0c-23.8,0 -43.225,-19.425 -43.225,-43.225l0,-62.3c0,-23.975 19.425,-43.4 43.225,-43.4l16.975,0c5.399,0 10.558,0.985 15.312,2.785c4.744,-1.8 9.882,-2.785 15.241,-2.785l16.975,0c23.663,0 42.724,18.923 43.215,42.468l-26.877,0c-0.898,-9.253 -7.138,-16.568 -16.513,-16.568l-7.77,-0c2.343,5.353 3.641,11.273 3.641,17.5l0,62.3c0,6.154 -1.287,12.016 -3.61,17.325l7.739,0c9.119,0 15.272,-6.922 16.428,-15.815l26.947,0c-0.794,23.106 -19.733,41.715 -43.199,41.715l-16.975,0c-5.36,0 -10.497,-0.985 -15.241,-2.783Zm1.138,-42.017l0,-59.325c0,-10.325 -6.475,-18.9 -16.625,-18.9l-16.625,0c-10.15,0 -16.625,8.575 -16.625,18.9l0,59.325c0,10.325 6.475,18.9 16.625,18.9l16.625,0c10.15,0 16.625,-8.575 16.625,-18.9Zm74.343,0.461l-26.788,0l0,-26.064l26.788,0l0,26.064Z" />
    </svg>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <>
      <nav className="fixed top-0 left-0 z-50 w-full">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-5 md:px-8">
          <a href="#hero" aria-label="OndreCreates home" className="text-white">
            <OcLogo />
          </a>

          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
            className="flex flex-col gap-1.5"
          >
            <span className="block h-0.5 w-6 bg-white" />
            <span className="block h-0.5 w-6 bg-white" />
            <span className="block h-0.5 w-6 bg-white" />
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-[#1F1F1F]">
          <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-5 md:px-8">
            <a
              href="#hero"
              onClick={close}
              aria-label="OndreCreates home"
              className="text-white"
            >
              <OcLogo />
            </a>

            <button onClick={close} aria-label="Close menu" className="text-white">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <line x1="4" y1="4" x2="20" y2="20" />
                <line x1="20" y1="4" x2="4" y2="20" />
              </svg>
            </button>
          </div>

          <div className="flex h-[calc(100dvh-76px)] items-center justify-center">
            <ul className="flex flex-col items-center gap-8">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={close}
                    className="text-3xl font-medium text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
