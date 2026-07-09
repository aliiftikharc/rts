"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Header.module.css';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className="container">
        <nav className={styles.nav}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoPrimary}>Royal</span>
            <span className={styles.logoAccent} />
            <span className={styles.logoSub}>Travel Services</span>
            <span className={styles.logoEst}>— Est. 1967 —</span>
          </Link>

          {/* Hamburger button — visible only on mobile */}
          <button
            className={`${styles.hamburger} ${mobileOpen ? styles.hamburgerOpen : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
          </button>

          {/* Desktop menu */}
          <ul className={styles.menu}>
            <li>
              <Link href="/" className={`${styles.link} ${pathname === '/' ? styles.active : ''}`}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className={`${styles.link} ${pathname === '/about' ? styles.active : ''}`}>
                About
              </Link>
            </li>
            <li>
              <Link href="/services" className={`${styles.link} ${pathname === '/services' ? styles.active : ''}`}>
                Services
              </Link>
            </li>
            <li>
              <Link href="/packages" className={`${styles.link} ${pathname.startsWith('/packages') ? styles.active : ''}`}>
                Packages
              </Link>
            </li>
            <li>
              <Link href="/contact" className={`btn btn-primary ${styles.contactBtn}`}>
                Contact Us
              </Link>
            </li>
          </ul>

          {/* Mobile menu overlay */}
          <div className={`${styles.mobileOverlay} ${mobileOpen ? styles.mobileOverlayOpen : ''}`}>
            <ul className={styles.mobileMenu}>
              <li>
                <Link href="/" className={`${styles.mobileLink} ${pathname === '/' ? styles.active : ''}`}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className={`${styles.mobileLink} ${pathname === '/about' ? styles.active : ''}`}>
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className={`${styles.mobileLink} ${pathname === '/services' ? styles.active : ''}`}>
                  Services
                </Link>
              </li>
              <li>
                <Link href="/packages" className={`${styles.mobileLink} ${pathname.startsWith('/packages') ? styles.active : ''}`}>
                  Packages
                </Link>
              </li>
              <li>
                <Link href="/contact" className={`btn btn-primary ${styles.mobileContactBtn}`}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}
