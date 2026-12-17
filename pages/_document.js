import { Html, Head, Main, NextScript } from 'next/document';
import { asset } from '../lib/site';

export default function Document() {
  return (
    <Html lang="he" dir="rtl">
      <Head>
        <link rel="icon" type="image/svg+xml" href={asset('/static/favicon.svg')} />
        <link rel="apple-touch-icon" href={asset('/static/logo-mark.png')} />
        <meta name="theme-color" content="#2e4468" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Assistant:wght@300;400;600;700&family=Heebo:wght@400;500;700&display=swap"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
