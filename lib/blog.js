import client from '../tina/__generated__/client';

// Drafts never appear in the blog list. Their own page is only built locally, so they can be previewed while editing.
export async function getPosts({ includeDrafts = false } = {}) {
  const posts = [];
  let after;
  do {
    const res = await client.queries.postConnection({ first: 50, after });
    const conn = res.data.postConnection;
    conn.edges.forEach(({ node }) => posts.push(node));
    after = conn.pageInfo.hasNextPage ? conn.pageInfo.endCursor : null;
  } while (after);
  return posts
    .filter((p) => includeDrafts || !p.draft)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

export const formatDate = (date) =>
  date ? new Date(date).toLocaleDateString('he-IL', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
