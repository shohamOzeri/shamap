import Header from './Header';
import Footer from './Footer';
import Seo from './Seo';

export default function Layout({ site, title, description, children }) {
  return (
    <>
      <Seo site={site} title={title} description={description} />
      <Header site={site} />
      <main>{children}</main>
      <Footer site={site} />
    </>
  );
}
