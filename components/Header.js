import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { asset, services } from '../lib/site';

export default function Header({ site }) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  // Close menus after navigating.
  useEffect(() => {
    const close = () => { setMenuOpen(false); setServicesOpen(false); };
    router.events.on('routeChangeComplete', close);
    router.events.on('hashChangeComplete', close);
    return () => {
      router.events.off('routeChangeComplete', close);
      router.events.off('hashChangeComplete', close);
    };
  }, [router.events]);

  const isActive = (href) => router.pathname === href;

  return (
    <header className="site-header">
      <div className="container nav">
        <Link href="/" className="nav__brand">
          <img src={asset('/static/logo-mark.png')} alt="" className="nav__logo" />
          <span className="nav__name">{site.title}</span>
        </Link>

        <button
          type="button"
          className="nav__toggle"
          aria-label="תפריט"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span /><span />
        </button>

        <nav aria-label="ניווט ראשי">
          <ul className={`nav__menu${menuOpen ? ' is-open' : ''}`}>
            <li><Link href="/" className={`nav__link${isActive('/') ? ' is-active' : ''}`}>בית</Link></li>
            <li
              className={`dropdown${servicesOpen ? ' is-open' : ''}`}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <div className="dropdown__head">
                <Link href="/#services" className="nav__link">שירותים</Link>
                <button
                  type="button"
                  className="dropdown__toggle"
                  aria-label="הצג שירותים"
                  aria-expanded={servicesOpen}
                  onClick={() => setServicesOpen(!servicesOpen)}
                >▾</button>
              </div>
              <ul className="dropdown__menu">
                {services.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} className={`dropdown__link${isActive(s.href) ? ' is-active' : ''}`}>{s.label}</Link>
                  </li>
                ))}
              </ul>
            </li>
            <li><Link href="/about" className={`nav__link${isActive('/about') ? ' is-active' : ''}`}>אודות</Link></li>
            <li><Link href="/#contact" className="nav__link nav__link--cta">צרי קשר</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
