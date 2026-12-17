import { useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';

// GitHub Pages serves 404.html for unknown URLs; send visitors back to the home page.
export default function NotFound() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/');
  }, [router]);

  return (
    <>
      <Head>
        <title>הדף לא נמצא</title>
        <meta name="robots" content="noindex" />
      </Head>
      <main className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <p>הדף לא נמצא, מעבירים לדף הבית…</p>
          <Link href="/">לדף הבית</Link>
        </div>
      </main>
    </>
  );
}
