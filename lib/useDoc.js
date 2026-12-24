import { useTina } from 'tinacms/dist/react';

// Wraps useTina: returns the live document so edits in the admin show up immediately.
export function useDoc(doc, collection) {
  const { data } = useTina(doc);
  // During client-side navigation/refetch useTina can briefly return data of another query; fall back to the build-time data.
  return data?.[collection] ?? doc.data[collection];
}
