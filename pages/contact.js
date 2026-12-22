import Layout from '../components/Layout';
import ContactSection from '../components/ContactSection';
import { useDoc } from '../lib/useDoc';
import { getCommonDocs, getDoc } from '../lib/tina';

// Standalone contact page; the same section also appears at the bottom of the home page.
export default function Contact({ site, contact: contactDoc }) {
  const contact = useDoc(contactDoc, 'contact');
  return (
    <Layout site={site} title={contact.title} seo={contact.seo}>
      <ContactSection contact={contact} />
    </Layout>
  );
}

export async function getStaticProps() {
  return {
    props: {
      ...(await getCommonDocs()),
      contact: await getDoc('contact', 'contact.json'),
    },
  };
}
