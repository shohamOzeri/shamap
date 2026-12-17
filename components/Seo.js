import Head from 'next/head';
import { useRouter } from 'next/router';
import { asset, basePath } from '../lib/site';

export default function Seo({ site, title, description }) {
  const router = useRouter();
  const fullTitle = title ? `${title} | ${site.title}` : site.title;
  const desc = description || site.description;
  const base = (site.url || '').replace(/\/+$/, '');
  const canonical = base ? `${base}${basePath}${router.asPath.split(/[?#]/)[0]}` : null;
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      {canonical && <link rel="canonical" href={canonical} />}
      {canonical && <meta property="og:url" content={canonical} />}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="he_IL" />
      <meta property="og:image" content={`${site.url || ''}${asset('/static/og-image.jpg')}`} />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
}
