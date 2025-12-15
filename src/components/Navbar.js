'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          Nabil<span>.Design</span>
        </Link>
        <ul className={styles.navLinks}>
          <li>
            <Link 
              href="/" 
              className={`${styles.link} ${isActive('/') ? styles.activeLink : ''}`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              href="/works" 
              className={`${styles.link} ${isActive('/works') ? styles.activeLink : ''}`}
            >
              Works
            </Link>
          </li>
          <li>
            <Link 
              href="/contact" 
              className={`${styles.link} ${isActive('/contact') ? styles.activeLink : ''}`}
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
