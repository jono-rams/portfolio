'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu } from 'lucide-react';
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
 * Primary top navigation bar. Sits borderless over the opening view and gains
 * crisp surface separation on scroll with zero layout shift on active links.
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
          className="font-display font-bold text-[1.125rem] tracking-[-0.03em] text-text-main hover:text-accent transition-colors duration-200 whitespace-nowrap"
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
                      ? 'text-text-main after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:bg-accent'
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
              className="inline-flex items-center gap-1 py-1 text-text-secondary hover:text-text-main transition-colors duration-200 whitespace-nowrap"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={GUMROAD_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={GUMROAD_PRODUCT_NAME}
              className="inline-flex items-center gap-1 py-1 text-text-secondary hover:text-accent transition-colors duration-200 whitespace-nowrap"
            >
              <span>Support</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </nav>

          <ThemeToggle />
        </div>

        <div className="flex md:hidden items-center gap-1">
          <ThemeToggle />
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open menu"
                className="h-10 w-10 text-text-main hover:bg-surface-subtle"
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
              <nav aria-label="Mobile navigation" className="mt-10 flex flex-col gap-1">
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
                      className={`min-h-[44px] flex items-center font-display text-[length:var(--text-body)] font-medium transition-colors duration-200 ${
                        isActive
                          ? 'text-accent'
                          : 'text-text-main hover:text-accent'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <div className="pt-3 mt-3 border-t border-line flex flex-col gap-1">
                  <a
                    href={RESUME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="min-h-[44px] inline-flex items-center justify-between text-[length:var(--text-body)] font-medium text-text-secondary hover:text-text-main transition-colors duration-200"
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
                    className="min-h-[44px] inline-flex items-center justify-between text-[length:var(--text-body)] font-medium text-text-secondary hover:text-accent transition-colors duration-200"
                  >
                    <span>Support my work</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
