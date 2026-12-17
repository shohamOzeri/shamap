import ServicePage from '../components/ServicePage';
import { getContent } from '../lib/content';

export default ServicePage;

export function getStaticProps() {
  return {
    props: {
      site: getContent('settings', 'site'),
      page: getContent('pages', 'fertility-awareness'),
    },
  };
}
