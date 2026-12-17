import Head from 'next/head';
import { asset } from '../lib/site';

export default function Seo({ site, title, description }) {
  const fullTitle = title ? `${title} | ${site.title}` : site.title;
  const desc = description || site.description;
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="he_IL" />
      <meta property="og:image" content={`${site.url || ''}${asset('/static/og-image.jpg')}`} />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
}
