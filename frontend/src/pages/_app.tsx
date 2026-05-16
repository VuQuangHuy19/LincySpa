import type { AppProps } from 'next/app';
import { Provider } from 'react-redux';
//import { store } from '@/store';
import MainLayout from '@/components/layout/MainLayout';
import '@/styles/globals.css';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

function MyApp({ Component, pageProps }: AppProps) {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    //<Provider store={store}>
      <MainLayout>
        <Component {...pageProps} />
      </MainLayout>
    //</Provider>
  );
}

export default MyApp;
