import client from '../tina/__generated__/client';

// Fetches a TinaCMS document at build time. Returns { data, query, variables },
// which is the shape useTina() expects for live editing in the admin.
export async function getDoc(collection, relativePath) {
  const res = await client.queries[collection]({ relativePath });
  return { data: res.data, query: res.query, variables: res.variables };
}

export async function getCommonDocs() {
  return { site: await getDoc('site', 'site.json') };
}
