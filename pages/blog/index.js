import Link from 'next/link';
import { tinaField } from 'tinacms/dist/react';
import Layout from '../../components/Layout';
import Photo from '../../components/Photo';
import ContactCta from '../../components/ContactCta';
import { useDoc } from '../../lib/useDoc';
import { getCommonDocs, getDoc } from '../../lib/tina';
import { getPosts, formatDate } from '../../lib/blog';

export default function Blog({ site, page: pageDoc, posts }) {
  const page = useDoc(pageDoc, 'blog');
  posts = orderPosts(posts, page.pinned);
  return (
    <Layout site={site} title={page.title} seo={page.seo}>
      <section className="page-head">
        <div className="container">
          <h1 className="page-head__title" data-tina-field={tinaField(page, 'title')}>{page.title}</h1>
          {page.intro && <p className="page-head__lead" data-tina-field={tinaField(page, 'intro')}>{page.intro}</p>}
        </div>
      </section>

      <section className="section">
        <div className="container">
          {posts.length > 0 ? (
            <div className="cards cards--blog">
              {posts.map((p, i) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className={`card${i === 0 ? ' card--featured' : ''}`}>
                  <Photo src={p.coverImage} alt={p.coverAlt || `תמונה: ${p.title}`} className="card__photo" />
                  <div className="card__body">
                    <p className="post-meta">
                      {formatDate(p.date)}{p.author && ` · ${p.author}`}{p.draft && ' · טיוטה'}
                    </p>
                    {i === 0 && <p className="section__eyebrow">הפוסט האחרון</p>}
                    <h2 className="card__title">{p.title}</h2>
                    {p.excerpt && <p className="card__text">{p.excerpt}</p>}
                    <span className="card__more">להמשך קריאה ←</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="contact__empty">עדיין אין פוסטים. בקרוב!</p>
          )}
        </div>
      </section>

      <ContactCta />
    </Layout>
  );
}

// Posts listed in the blog page's "Post order" come first, in that order; the rest keep newest-first.
function orderPosts(posts, pinned = []) {
  const slugs = (pinned || [])
    .map((p) => p?.post?._sys?.filename || (typeof p?.post === 'string' ? p.post.split('/').pop().replace(/\.md$/, '') : null))
    .filter(Boolean);
  const rank = (p) => { const i = slugs.indexOf(p.slug); return i === -1 ? Infinity : i; };
  return [...posts].sort((a, b) => rank(a) - rank(b));
}

export async function getStaticProps() {
  const posts = (await getPosts()).map((p) => ({
    slug: p._sys.filename,
    title: p.title,
    date: p.date || null,
    author: p.author || null,
    excerpt: p.excerpt || null,
    coverImage: p.coverImage || null,
    coverAlt: p.coverAlt || null,
    draft: !!p.draft,
  }));
  return {
    props: {
      ...(await getCommonDocs()),
      page: await getDoc('blog', 'blog.json'),
      posts,
    },
  };
}
