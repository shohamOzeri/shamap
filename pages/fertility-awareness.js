import ServicePage, { serviceStaticProps } from '../components/ServicePage';

export default ServicePage;

export const getStaticProps = serviceStaticProps('fertilityAwareness', 'fertility-awareness.json');
