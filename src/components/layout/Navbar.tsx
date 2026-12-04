'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Heart, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ThemeToggle from '@/components/ui/ThemeToggle';
import {
  GUMROAD_PRODUCT_NAME,
  GUMROAD_SUPPORT_URL,
} from '@/config/monetization';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

const RESUME_URL =
  'https://firebasestorage.googleapis.com/v0/b/portfolio-21255.appspot.com/o/docs%2FResume.pdf?alt=media&token=4395395e-95af-4909-b79e-a806a0d84a22';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

/**
 * Primary top navigation bar. Sits borderless over the opening canvas, gains
 * crisp surface separation on scroll, and includes the Support CTA and theme toggle.
 */
const Navbar = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md border-b border-line'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-6">
        <Link
          href="/"
          className="font-display font-bold text-[1.1875rem] tracking-[-0.03em] text-text-main hover:text-accent transition-colors duration-200 whitespace-nowrap"
        >
          Jonathan Rampersad
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-6 text-[length:var(--text-sm)] font-medium"
          >
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 transition-colors duration-200 whitespace-nowrap ${
                    isActive
                      ? 'text-text-main font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:bg-accent'
                      : 'text-text-secondary hover:text-text-main'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-text-secondary hover:text-accent transition-colors duration-200 whitespace-nowrap"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </nav>

          <div className="flex items-center gap-2.5 pl-2 border-l border-line">
            <a
              href={GUMROAD_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={GUMROAD_PRODUCT_NAME}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-md border border-line-strong bg-surface/60 text-[length:var(--text-sm)] font-medium text-text-main hover:border-accent hover:text-accent transition-[color,background-color,border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap"
            >
              <Heart className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
              <span>Support</span>
            </a>
            <ThemeToggle />
          </div>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open menu"
                className="min-h-[40px] min-w-[40px] text-text-main hover:bg-surface-subtle"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="bg-surface border-l border-line w-[280px] p-6"
            >
              <SheetHeader className="sr-only">
                <SheetTitle>Navigation menu</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="mt-10 flex flex-col gap-2">
                {navLinks.map((link) => {
                  const isActive =
                    link.href === '/'
                      ? pathname === '/'
                      : pathname.startsWith(link.href);

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`min-h-[44px] flex items-center font-display text-[length:var(--text-body)] font-semibold transition-colors duration-200 ${
                        isActive
                          ? 'text-accent'
                          : 'text-text-main hover:text-accent'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="pt-4 mt-2 border-t border-line min-h-[44px] inline-flex items-center gap-1.5 text-[length:var(--text-body)] font-medium text-text-secondary hover:text-accent transition-colors duration-200"
                >
                  <span>Download resume</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={GUMROAD_SUPPORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={GUMROAD_PRODUCT_NAME}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="mt-3 min-h-[44px] px-4 rounded-md border border-line-strong bg-background/60 inline-flex items-center justify-center gap-2 text-[length:var(--text-body)] font-medium text-text-main hover:border-accent hover:text-accent transition-[color,background-color,border-color] duration-200"
                >
                  <Heart className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                  <span>Support my work</span>
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
