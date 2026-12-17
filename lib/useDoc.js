import { useTina } from 'tinacms/dist/react';

// Wraps useTina: returns the live document so edits in the admin show up immediately.
export function useDoc(doc, collection) {
  const { data } = useTina(doc);
  return data[collection];
}
