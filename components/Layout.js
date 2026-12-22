import Header from './Header';
import Footer from './Footer';
import Seo from './Seo';
import { useDoc } from '../lib/useDoc';

// `site` is the TinaCMS "site" document (see lib/tina.js).
export default function Layout({ site: siteDoc, title, seo, children }) {
  const site = useDoc(siteDoc, 'site');
  return (
    <>
      <Seo site={site} title={title} seo={seo} />
      <Header site={site} />
      <main>{children}</main>
      <Footer site={site} />
    </>
  );
}
