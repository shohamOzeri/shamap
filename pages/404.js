import { useEffect } from 'react';
import Head from 'next/head';
import { asset } from '../lib/site';

// GitHub Pages serves 404.html for unknown URLs; send visitors back to the home page.
export default function NotFound() {
  useEffect(() => {
    window.location.replace(asset('/'));
  }, []);

  return (
    <>
      <Head>
        <title>הדף לא נמצא</title>
        <meta name="robots" content="noindex" />
      </Head>
      <main className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <p>הדף לא נמצא, מעבירים לדף הבית…</p>
          <a href={asset('/')}>לדף הבית</a>
        </div>
      </main>
    </>
  );
}
