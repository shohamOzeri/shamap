import { tinaField } from 'tinacms/dist/react';

export default function ContactSection({ contact }) {
  const items = [
    contact.phone && { field: 'phone', label: 'טלפון', value: contact.phone, href: `tel:${contact.phone}`, ltr: true },
    contact.email && { field: 'email', label: 'אימייל', value: contact.email, href: `mailto:${contact.email}`, ltr: true },
    contact.whatsapp && { field: 'whatsapp', label: 'וואטסאפ', value: 'שליחת הודעה', href: `https://wa.me/${contact.whatsapp}` },
    contact.whatsappGroup && { field: 'whatsappGroup', label: 'קבוצת וואטסאפ', value: contact.whatsappGroupLabel || 'הצטרפות לקבוצה', href: contact.whatsappGroup },
    contact.instagram && { field: 'instagram', label: 'אינסטגרם', value: 'לעמוד האינסטגרם', href: contact.instagram },
  ].filter(Boolean);

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section__head">
          <p className="section__eyebrow" data-tina-field={tinaField(contact, 'eyebrow')}>{contact.eyebrow || 'נשמח להיות בקשר'}</p>
          <h2 className="section__title" data-tina-field={tinaField(contact, 'title')}>{contact.title}</h2>
          {contact.intro && <p className="section__lead" data-tina-field={tinaField(contact, 'intro')}>{contact.intro}</p>}
        </div>
        {items.length > 0 ? (
          <ul className="contact__list">
            {items.map((item) => (
              <li key={item.label} className="contact__item" data-tina-field={tinaField(contact, item.field)}>
                <span className="contact__label">{item.label}</span>
                <a href={item.href} dir={item.ltr ? 'ltr' : undefined}>{item.value}</a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="contact__empty">פרטי התקשרות יתווספו בקרוב.</p>
        )}
      </div>
    </section>
  );
}
