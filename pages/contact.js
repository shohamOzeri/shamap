import Layout from '../components/Layout';
import ContactSection from '../components/ContactSection';
import { getContent } from '../lib/content';

// Standalone contact page; the same section also appears at the bottom of the home page.
export default function Contact({ site, contact }) {
  return (
    <Layout site={site} title={contact.title}>
      <ContactSection contact={contact} />
    </Layout>
  );
}

export function getStaticProps() {
  return {
    props: {
      site: getContent('settings', 'site'),
      contact: getContent('pages', 'contact'),
    },
  };
}
