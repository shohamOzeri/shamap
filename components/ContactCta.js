import Link from 'next/link';
import { tinaField } from 'tinacms/dist/react';
import { useDoc } from '../lib/useDoc';

// Call-to-action band shown at the bottom of every page except home (which ends with the contact section).
// Text and button label come from the site settings in TinaCMS.
export default function ContactCta({ site: siteDoc }) {
  const site = useDoc(siteDoc, 'site');
  const cta = site.cta || {};
  return (
    <section className="cta">
      <div className="container">
        <p className="cta__text" data-tina-field={tinaField(cta, 'text')}>{cta.text}</p>
        <Link href="/#contact" className="btn btn--primary" data-tina-field={tinaField(cta, 'button')}>{cta.button}</Link>
      </div>
    </section>
  );
}
