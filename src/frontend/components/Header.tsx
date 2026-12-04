import Link from "next/link";
import { primaryNavigation } from "@/lib/navigation";
import { MobileMenuToggle } from "@/components/MobileMenuToggle";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-secondary-500 bg-transparent dark:bg-neutral-950 dark:border-secondary-600">
      <div className="max-w-80rem mx-auto px-4 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-primary-900 dark:text-neutral-white text-lg font-semibold"
        >
          BitWrite
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {primaryNavigation.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-neutral-800 dark:text-neutral-200 hover:text-primary-600 focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <MobileMenuToggle />
      </div>
    </header>
  );
}
