import Link from 'next/link';
import Layout from '../components/Layout';
import Photo from '../components/Photo';
import ContactSection from '../components/ContactSection';
import { getContent } from '../lib/content';
import { asset } from '../lib/site';

export default function Home({ site, page, contact }) {
  const heroBg = asset(page.heroImage || '/static/images/hero-bg.jpg');
  return (
    <Layout site={site}>
      <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="container hero__content">
          <div className="hero__card">
            <img src={asset('/static/full-logo.jpeg')} alt={site.title} className="hero__logo" />
            <h1 className="hero__title">{page.heroTitle}</h1>
            {page.heroSubtitle && <p className="hero__subtitle">{page.heroSubtitle}</p>}
            <div className="hero__actions">
              <Link href="/about" className="btn btn--primary">אודות</Link>
              <Link href="/#contact" className="btn btn--outline">צרי קשר</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section services">
        <div className="container">
          <div className="section__head">
            <p className="section__eyebrow">מה אני מציעה</p>
            <h2 className="section__title">{page.servicesTitle}</h2>
          </div>
          <div className="cards">
            {page.services?.map((s) => (
              <Link key={s.link} href={s.link} className="card">
                <Photo src={s.image} alt={s.imageAlt || `תמונה: ${s.title}`} className="card__photo" />
                <div className="card__body">
                  <h3 className="card__title">{s.title}</h3>
                  <p className="card__text">{s.description}</p>
                  <span className="card__more">לפרטים נוספים ←</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactSection contact={contact} />
    </Layout>
  );
}

export function getStaticProps() {
  return {
    props: {
      site: getContent('settings', 'site'),
      page: getContent('pages', 'home'),
      contact: getContent('pages', 'contact'),
    },
  };
}
