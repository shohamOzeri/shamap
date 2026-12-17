import { asset } from '../lib/site';

export default function Footer({ site }) {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <img src={asset('/static/logo-mark.png')} alt="" className="site-footer__logo" />
        <p className="site-footer__name">{site.title}</p>
        {site.description && <p className="site-footer__tag">{site.description}</p>}
        <p className="site-footer__copy">© {new Date().getFullYear()} {site.title}. כל הזכויות שמורות.</p>
      </div>
    </footer>
  );
}
