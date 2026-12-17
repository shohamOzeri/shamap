import Layout from '../components/Layout';
import Photo from '../components/Photo';
import ContactCta from '../components/ContactCta';
import { getContent } from '../lib/content';

export default function About({ site, page }) {
  return (
    <Layout site={site} title={page.title} description={page.description}>
      <section className="page-head">
        <div className="container">
          <h1 className="page-head__title">{page.title}</h1>
        </div>
      </section>
      <section className="section">
        <div className="container row">
          <div className="row__text">
            {page.body && <p>{page.body}</p>}
          </div>
          <Photo src={page.image} alt={page.imageAlt || 'תמונה של שהם'} className="row__photo row__photo--portrait" />
        </div>
      </section>
      <ContactCta />
    </Layout>
  );
}

export function getStaticProps() {
  return {
    props: {
      site: getContent('settings', 'site'),
      page: getContent('pages', 'about'),
    },
  };
}
