import { useEffect, useState } from 'react';
import { tinaField } from 'tinacms/dist/react';
import { asset } from '../lib/site';

export default function Footer({ site }) {
  // The HTML is exported at build time, so start from the build year and refresh it in the browser.
  const [year, setYear] = useState(process.env.NEXT_PUBLIC_BUILD_YEAR);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <img src={asset('/static/logo-mark.png')} alt="" className="site-footer__logo" />
        <p className="site-footer__name" data-tina-field={tinaField(site, 'title')}>{site.title}</p>
        {site.footerTagline && (
          <p className="site-footer__tag" data-tina-field={tinaField(site, 'footerTagline')}>{site.footerTagline}</p>
        )}
        <p className="site-footer__copy" data-tina-field={tinaField(site, 'footerCopyright')}>
          © {year} {site.title}. {site.footerCopyright}
        </p>
      </div>
    </footer>
  );
}
