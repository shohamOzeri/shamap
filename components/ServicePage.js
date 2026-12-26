import { useState } from 'react';
import { tinaField } from 'tinacms/dist/react';
import Layout from './Layout';
import Photo from './Photo';
import ContactCta from './ContactCta';
import { formatText } from '../lib/format';
import { useDoc } from '../lib/useDoc';
import { getCommonDocs, getDoc } from '../lib/tina';

// Shared layout for the service pages: intro, then text/photo rows that alternate sides.
// `collection` is the TinaCMS collection name of the page document.
export default function ServicePage({ site, page: pageDoc, collection }) {
  const page = useDoc(pageDoc, collection);
  return (
    <Layout site={site} title={page.title} seo={page.seo}>
      <section className="page-head">
        <div className="container">
          <h1 className="page-head__title" data-tina-field={tinaField(page, 'title')}>{page.title}</h1>
          {page.intro && <p className="page-head__lead" data-tina-field={tinaField(page, 'intro')}>{formatText(page.intro)}</p>}
        </div>
      </section>

      {(page.image || page.sections?.length > 0) && (
        <section className="section">
          <div className="container">
            {page.image && (
              <div data-tina-field={tinaField(page, 'image')}>
                <Photo src={page.image} alt={page.imageAlt || `תמונה: ${page.title}`} className="page-photo" />
              </div>
            )}
            {page.sections?.map((s, i) => (
              <div key={i} className={`row${i % 2 === 1 ? ' row--reverse' : ''}`} data-tina-field={tinaField(s)}>
                <div className="row__text">
                  {s.heading && <h2 data-tina-field={tinaField(s, 'heading')}>{s.heading}</h2>}
                  {s.tabs?.length > 0 && <SectionTabs tabs={s.tabs} />}
                  {s.body && <p data-tina-field={tinaField(s, 'body')}>{formatText(s.body)}</p>}
                </div>
                <div data-tina-field={tinaField(s, 'image')}>
                  <Photo src={s.image} alt={s.imageAlt} className="row__photo" />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {(page.extraTitle || page.extraBody) && (
        <section className="section">
          <div className="container">
            <div className="row">
              <div className="row__text">
                {page.extraTitle && <h2 data-tina-field={tinaField(page, 'extraTitle')}>{page.extraTitle}</h2>}
                {page.extraBody && <p className="row__body" data-tina-field={tinaField(page, 'extraBody')}>{formatText(page.extraBody)}</p>}
              </div>
              <div data-tina-field={tinaField(page, 'extraImage')}>
                <Photo src={page.extraImage} alt={page.extraImageAlt || ''} className="row__photo" />
              </div>
            </div>
          </div>
        </section>
      )}

      {page.offerCards?.length > 0 && (
        <section className="section offer-band">
          <div className="container offer">
            {page.offerTitle && <h2 className="offer__title" data-tina-field={tinaField(page, 'offerTitle')}>{page.offerTitle}</h2>}
            <div className="cards cards--offer">
              {page.offerCards.map((card, i) => (
                <div key={i} className="card" data-tina-field={tinaField(card)}>
                  <div className="card__body">
                    <h3 className="card__title" data-tina-field={tinaField(card, 'title')}>{card.title}</h3>
                    {card.body && <p className="card__text" data-tina-field={tinaField(card, 'body')}>{formatText(card.body)}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactCta site={site} />
    </Layout>
  );
}

// Buttons that switch between alternative texts of a section; the first tab is shown by default.
function SectionTabs({ tabs }) {
  const [active, setActive] = useState(0);
  const tab = tabs[active] || tabs[0];
  return (
    <>
      <div className="tabs" role="tablist">
        {tabs.map((t, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={`tabs__btn${i === active ? ' is-active' : ''}`}
            onClick={() => setActive(i)}
            data-tina-field={tinaField(t, 'label')}
          >{t.label}</button>
        ))}
      </div>
      {tab.body && <p role="tabpanel" data-tina-field={tinaField(tab, 'body')}>{formatText(tab.body)}</p>}
    </>
  );
}

export const serviceStaticProps = (collection, file) => async () => ({
  props: {
    ...(await getCommonDocs()),
    page: await getDoc(collection, file),
    collection,
  },
});
