import client from '../tina/__generated__/client';

// Drafts are visible while running locally (so they can be previewed) but not in the exported site.
const showDrafts = process.env.NODE_ENV !== 'production';

export async function getPosts() {
  const posts = [];
  let after;
  do {
    const res = await client.queries.postConnection({ first: 50, after });
    const conn = res.data.postConnection;
    conn.edges.forEach(({ node }) => posts.push(node));
    after = conn.pageInfo.hasNextPage ? conn.pageInfo.endCursor : null;
  } while (after);
  return posts
    .filter((p) => showDrafts || !p.draft)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

export const formatDate = (date) =>
  date ? new Date(date).toLocaleDateString('he-IL', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
