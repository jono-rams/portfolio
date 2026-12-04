import Link from 'next/link';
import { ArrowUpRight, Heart } from 'lucide-react';
import {
  GUMROAD_PRODUCT_NAME,
  GUMROAD_SUPPORT_URL,
} from '@/config/monetization';

const RESUME_URL =
  'https://firebasestorage.googleapis.com/v0/b/portfolio-21255.appspot.com/o/docs%2FResume.pdf?alt=media&token=4395395e-95af-4909-b79e-a806a0d84a22';

/**
 * Global site footer with navigation links, Privacy Policy link, Support CTA, and copyright.
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface mt-auto">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-[length:var(--text-sm)] text-text-secondary">
        <div className="space-y-1">
          <p className="font-display font-semibold text-text-main">
            Jonathan Rampersad
          </p>
          <p className="tabular-nums">
            &copy; {currentYear} Jonathan Rampersad. All rights reserved.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          <Link
            href="/projects"
            className="min-h-[40px] inline-flex items-center hover:text-text-main transition-colors duration-200"
          >
            Projects
          </Link>
          <Link
            href="/about"
            className="min-h-[40px] inline-flex items-center hover:text-text-main transition-colors duration-200"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="min-h-[40px] inline-flex items-center hover:text-text-main transition-colors duration-200"
          >
            Contact
          </Link>
          <Link
            href="/privacy-policy"
            className="min-h-[40px] inline-flex items-center hover:text-text-main transition-colors duration-200"
          >
            Privacy policy
          </Link>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] inline-flex items-center gap-1 hover:text-accent transition-colors duration-200"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href={GUMROAD_SUPPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={GUMROAD_PRODUCT_NAME}
            className="min-h-[40px] inline-flex items-center gap-1.5 text-text-main font-medium hover:text-accent transition-colors duration-200"
          >
            <Heart className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
            <span>Support</span>
          </a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
