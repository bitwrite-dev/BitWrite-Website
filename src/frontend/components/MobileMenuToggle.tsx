"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { primaryNavigation } from "@/lib/navigation";

export function MobileMenuToggle() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  // Escape key handling — only active while menu is open.
  // Listener is added on open and removed on close.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Focus management — move focus to the first menu link when opening,
  // return focus to the toggle button when closing.
  useEffect(() => {
    if (isOpen) {
      const firstLink = document
        .getElementById("mobile-menu")
        ?.querySelector("a");
      firstLink?.focus();
    } else {
      toggleRef.current?.focus();
    }
  }, [isOpen]);

  return (
    <>
      <button
        ref={toggleRef}
        onClick={toggleMenu}
        className="md:hidden p-2 text-neutral-800 dark:text-neutral-200 hover:text-primary-600 focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label="Toggle navigation menu"
      >
        {isOpen ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        )}
      </button>

      {isOpen && (
        <div
          id="mobile-menu"
          className="md:hidden absolute top-16 left-0 right-0 border-b border-secondary-500 dark:border-secondary-600 bg-neutral-50 dark:bg-neutral-900 p-4 z-50"
          aria-label="Mobile navigation"
        >
          <nav className="flex flex-col gap-2">
            {primaryNavigation.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="block px-3 py-2 text-neutral-800 dark:text-neutral-200 hover:text-primary-600 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-md focus-visible:ring-2 focus-visible:ring-primary-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
