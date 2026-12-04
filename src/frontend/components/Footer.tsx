import Link from "next/link";
import { primaryNavigation } from "@/lib/navigation";

export function Footer() {
  return (
    <footer className="border-t border-secondary-500 bg-neutral-50 dark:bg-neutral-950 dark:border-secondary-600 mt-auto">
      <div className="max-w-80rem mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          <div>
            <h2 className="text-primary-900 dark:text-neutral-white font-semibold text-lg">
              BitWrite
            </h2>
            <p className="text-secondary-600 dark:text-neutral-400 text-sm mt-2">
              Engineering reliable software platforms.
            </p>
          </div>
          <nav className="flex flex-col md:flex-row gap-6">
            {primaryNavigation.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-secondary-600 dark:text-neutral-400 hover:text-primary-600 focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 text-sm transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
