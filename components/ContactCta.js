import Link from 'next/link';

// Call-to-action band shown at the bottom of every page except home (which ends with the contact section).
export default function ContactCta({ text = 'רוצה לשמוע עוד? אשמח לעמוד לרשותך.' }) {
  return (
    <section className="cta">
      <div className="container">
        <p className="cta__text">{text}</p>
        <Link href="/#contact" className="btn btn--primary">צרי קשר</Link>
      </div>
    </section>
  );
}
