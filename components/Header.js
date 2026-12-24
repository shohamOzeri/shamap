import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { tinaField } from 'tinacms/dist/react';
import { asset } from '../lib/site';

export default function Header({ site }) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the menu after navigating.
  useEffect(() => {
    const close = () => setMenuOpen(false);
    router.events.on('routeChangeComplete', close);
    router.events.on('hashChangeComplete', close);
    return () => {
      router.events.off('routeChangeComplete', close);
      router.events.off('hashChangeComplete', close);
    };
  }, [router.events]);

  const isActive = (href) => router.pathname === href || (href !== '/' && router.pathname.startsWith(`${href}/`));
  const navLink = (href, label) => (
    <li key={href}><Link href={href} className={`nav__link${isActive(href) ? ' is-active' : ''}`}>{label}</Link></li>
  );

  return (
    <header className="site-header">
      <div className="container nav">
        <Link href="/" className="nav__brand">
          <img src={asset('/static/logo-mark.png')} alt="" className="nav__logo" />
          <span className="nav__name">{site.title}</span>
        </Link>

        <nav aria-label="ניווט ראשי">
          <ul className={`nav__menu${menuOpen ? ' is-open' : ''}`}>
            {site.nav?.map((item) => navLink(item.href, item.label))}
            {site.navCta?.label && (
              <li><Link href={site.navCta.href || '/#contact'} className="nav__link nav__link--cta" data-tina-field={tinaField(site, 'navCta')}>{site.navCta.label}</Link></li>
            )}
          </ul>
        </nav>

        <button
          type="button"
          className="nav__toggle"
          aria-label="תפריט"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span /><span />
        </button>
      </div>
      {menuOpen && <div className="nav__backdrop" onClick={() => setMenuOpen(false)} aria-hidden="true" />}
    </header>
  );
}
