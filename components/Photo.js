import { asset } from '../lib/site';

// Image slot: shows a labelled placeholder until an image path is set in TinaCMS.
export default function Photo({ src, alt, className = '' }) {
  if (src) {
    return <img src={asset(src)} alt={alt || ''} className={`photo ${className}`} loading="lazy" />;
  }
  return (
    <div className={`photo photo--placeholder ${className}`} role="img" aria-label={alt || 'תמונה'}>
      <span>{alt || 'מקום לתמונה'}</span>
    </div>
  );
}
