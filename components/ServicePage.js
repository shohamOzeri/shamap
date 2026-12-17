import Layout from './Layout';
import Photo from './Photo';
import ContactCta from './ContactCta';

// Shared layout for the individual service pages: intro, then text/photo rows that alternate sides.
export default function ServicePage({ site, page }) {
  return (
    <Layout site={site} title={page.title} description={page.description}>
      <section className="page-head">
        <div className="container">
          <h1 className="page-head__title">{page.title}</h1>
          {page.intro && <p className="page-head__lead">{page.intro}</p>}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Photo src={page.image} alt={page.imageAlt || `תמונה: ${page.title}`} className="page-photo" />
          {page.sections?.map((s, i) => (
            <div key={i} className={`row${i % 2 === 1 ? ' row--reverse' : ''}`}>
              <div className="row__text">
                {s.heading && <h2>{s.heading}</h2>}
                {s.body && <p>{s.body}</p>}
              </div>
              <Photo src={s.image} alt={s.imageAlt} className="row__photo" />
            </div>
          ))}
        </div>
      </section>

      <ContactCta />
    </Layout>
  );
}
