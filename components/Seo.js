import Head from 'next/head';
import { useRouter } from 'next/router';
import { asset, basePath } from '../lib/site';

// `seo` is the page's SEO object from TinaCMS; empty fields fall back to the page title and site defaults.
export default function Seo({ site, title, seo = {} }) {
  const router = useRouter();
  const pageTitle = seo?.title || title;
  const fullTitle = pageTitle ? `${pageTitle} | ${site.title}` : site.title;
  const desc = seo?.description || site.description;
  const base = (site.url || '').replace(/\/+$/, '');
  const canonical = base ? `${base}${basePath}${router.asPath.split(/[?#]/)[0]}` : null;
  const image = seo?.image || site.seo?.image || '/static/og-image.jpg';
  const imageUrl = /^https?:/.test(image) ? image : `${base}${asset(image)}`;
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      {site.seo?.keywords && <meta name="keywords" content={site.seo.keywords} />}
      {canonical && <link rel="canonical" href={canonical} />}
      {canonical && <meta property="og:url" content={canonical} />}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="he_IL" />
      <meta property="og:image" content={imageUrl} />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
}
