import React from 'react';
import Header from './Header';
import Footer from './Footer';
import Head from 'next/head';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Lincy Eyebrows Beauty</title>
      </Head>
      <div className="min-h-screen flex flex-col bg-cream dark:bg-darkBrown transition-colors duration-300">
        <Header />
        <main className="flex-grow pt-[72px]">
          {children}
        </main>
        <Footer />
      </div>
    </>
  );
};

export default MainLayout;
