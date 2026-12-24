import { tinaField } from 'tinacms/dist/react';
import Layout from '../components/Layout';
import Photo from '../components/Photo';
import ContactCta from '../components/ContactCta';
import { useDoc } from '../lib/useDoc';
import { getCommonDocs, getDoc } from '../lib/tina';

export default function About({ site, page: pageDoc }) {
  const page = useDoc(pageDoc, 'about');
  return (
    <Layout site={site} title={page.title} seo={page.seo}>
      <section className="page-head">
        <div className="container">
          <h1 className="page-head__title" data-tina-field={tinaField(page, 'title')}>{page.title}</h1>
        </div>
      </section>
      <section className="section">
        <div className="container row row--top">
          <div className="row__text">
            {page.eyebrow && <p className="section__eyebrow" data-tina-field={tinaField(page, 'eyebrow')}>{page.eyebrow}</p>}
            {page.heading && <h2 data-tina-field={tinaField(page, 'heading')}>{page.heading}</h2>}
            {page.body && <p data-tina-field={tinaField(page, 'body')}>{page.body}</p>}
          </div>
          <div data-tina-field={tinaField(page, 'image')}>
            <Photo src={page.image} alt={page.imageAlt || 'תמונה של שהם'} className="row__photo row__photo--portrait" />
          </div>
        </div>
      </section>
      <ContactCta site={site} />
    </Layout>
  );
}

export async function getStaticProps() {
  return {
    props: {
      ...(await getCommonDocs()),
      page: await getDoc('about', 'about.json'),
    },
  };
}
