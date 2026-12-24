import Link from 'next/link';
import { tinaField } from 'tinacms/dist/react';
import Layout from '../components/Layout';
import Photo from '../components/Photo';
import ContactSection from '../components/ContactSection';
import { useDoc } from '../lib/useDoc';
import { getCommonDocs, getDoc } from '../lib/tina';
import { asset } from '../lib/site';

export default function Home({ site, page: pageDoc, contact: contactDoc }) {
  const page = useDoc(pageDoc, 'home');
  const contact = useDoc(contactDoc, 'contact');
  const heroBg = asset(page.heroImage || '/static/images/hero-bg.jpg');
  return (
    <Layout site={site} seo={page.seo}>
      <section className="hero" style={{ backgroundImage: `url(${heroBg})` }} data-tina-field={tinaField(page, 'heroImage')}>
        <div className="container hero__content">
          <div className="hero__card">
            <img src={asset(page.heroLogo || '/static/full-logo.jpeg')} alt={page.heroTitle || ''} className="hero__logo" data-tina-field={tinaField(page, 'heroLogo')} />
            <h1 className="hero__title" data-tina-field={tinaField(page, 'heroTitle')}>{page.heroTitle}</h1>
            {page.heroSubtitle && (
              <p className="hero__subtitle" data-tina-field={tinaField(page, 'heroSubtitle')}>{page.heroSubtitle}</p>
            )}
            <div className="hero__actions">
              {page.heroButtons?.map((b, i) => (
                <Link key={i} href={b.href || '/'} className={`btn btn--${b.style === 'outline' ? 'outline' : 'primary'}`} data-tina-field={tinaField(b)}>{b.label}</Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section services">
        <div className="container">
          <div className="section__head">
            <p className="section__eyebrow" data-tina-field={tinaField(page, 'servicesEyebrow')}>{page.servicesEyebrow}</p>
            <h2 className="section__title" data-tina-field={tinaField(page, 'servicesTitle')}>{page.servicesTitle}</h2>
          </div>
          <div className="cards">
            {page.services?.map((s, i) => (
              <Link key={i} href={s.link || '/'} className="card" data-tina-field={tinaField(s)}>
                <Photo src={s.image} alt={s.imageAlt || `תמונה: ${s.title}`} className="card__photo" />
                <div className="card__body">
                  <h3 className="card__title" data-tina-field={tinaField(s, 'title')}>{s.title}</h3>
                  <p className="card__text" data-tina-field={tinaField(s, 'description')}>{s.description}</p>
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

export async function getStaticProps() {
  return {
    props: {
      ...(await getCommonDocs()),
      page: await getDoc('home', 'home.json'),
      contact: await getDoc('contact', 'contact.json'),
    },
  };
}
