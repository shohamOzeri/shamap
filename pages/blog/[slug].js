import Link from 'next/link';
import { tinaField } from 'tinacms/dist/react';
import { TinaMarkdown } from 'tinacms/dist/rich-text';
import Layout from '../../components/Layout';
import Photo from '../../components/Photo';
import ContactCta from '../../components/ContactCta';
import { useDoc } from '../../lib/useDoc';
import { getCommonDocs, getDoc } from '../../lib/tina';
import { getPosts, formatDate } from '../../lib/blog';
import { asset } from '../../lib/site';

// Images inserted in the editor are stored as /static/uploads/..., so they need the basePath.
const markdownComponents = {
  img: ({ url, alt }) => <img src={/^https?:/.test(url) ? url : asset(url)} alt={alt || ''} loading="lazy" />,
};

export default function Post({ site, post: postDoc }) {
  const post = useDoc(postDoc, 'post');
  return (
    <Layout
      site={site}
      title={post.title}
      seo={{ description: post.excerpt, image: post.coverImage }}
    >
      <article>
        <header className="page-head">
          <div className="container">
            <p className="post-meta">
              <span data-tina-field={tinaField(post, 'date')}>{formatDate(post.date)}</span>
              {post.author && <span data-tina-field={tinaField(post, 'author')}> · {post.author}</span>}
            </p>
            <h1 className="page-head__title" data-tina-field={tinaField(post, 'title')}>{post.title}</h1>
            {post.tags?.length > 0 && (
              <ul className="post-tags" data-tina-field={tinaField(post, 'tags')}>
                {post.tags.map((t) => <li key={t}>{t}</li>)}
              </ul>
            )}
          </div>
        </header>

        <section className="section">
          <div className="container post">
            {post.coverImage && (
              <div data-tina-field={tinaField(post, 'coverImage')}>
                <Photo src={post.coverImage} alt={post.coverAlt} className="post__cover" />
              </div>
            )}
            <div className="post__body" data-tina-field={tinaField(post, 'body')}>
              <TinaMarkdown content={post.body} components={markdownComponents} />
            </div>
            <Link href="/blog" className="btn btn--outline post__back">→ חזרה לבלוג</Link>
          </div>
        </section>
      </article>

      <ContactCta site={site} />
    </Layout>
  );
}

export async function getStaticPaths() {
  const posts = await getPosts({ includeDrafts: process.env.NODE_ENV !== 'production' });
  return {
    paths: posts.map((p) => ({ params: { slug: p._sys.filename } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  return {
    props: {
      ...(await getCommonDocs()),
      post: await getDoc('post', `${params.slug}.md`),
    },
  };
}
