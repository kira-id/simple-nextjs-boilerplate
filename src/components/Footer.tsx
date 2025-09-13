"use client";
import Link from 'next/link';
import { footerLinks } from '../lib/routes.generated';

export default function Footer() {
  const year = new Date().getFullYear();
  const links = footerLinks;
  return (
    <footer className="mt-16 border-t border-gray-200/60 py-8 text-center text-xs text-gray-500 dark:border-white/10 dark:text-gray-400">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {links.length > 0 && (
          <nav className="mb-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm">
            {links.map((l) => (
              <Link key={l.path} href={l.path} className="text-blue-700 underline decoration-dotted underline-offset-4 dark:text-blue-400">
                {l.label || l.path}
              </Link>
            ))}
          </nav>
        )}
        <p>
          © {year} — Built with Next.js. No external images; gradients and shapes are procedurally generated.
        </p>
      </div>
    </footer>
  );
}

