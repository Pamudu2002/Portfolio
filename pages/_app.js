import '../styles/globals.css';
import Layout from '../components/Layout';
import Transition from '../components/Transition';
import { useRouter } from 'next/router';
import { AnimatePresence, motion } from 'framer-motion';

function MyApp({ Component, pageProps }) {
  const router = useRouter();

  // The admin panel has its own layout
  if (router.pathname === '/admin') return <Component {...pageProps} />;

  return( 
  <Layout>
    <AnimatePresence mode='wait'>
      <motion.div key={router.route} className='h-full'>
      <Transition />
      <Component {...pageProps} />
      </motion.div>
    </AnimatePresence>
  </Layout>
  );
}

export default MyApp;
