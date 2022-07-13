import Head from 'next/head';
import React from 'react';
type LayoutProps = {
  children: React.ReactNode
}

const Layout: React.FunctionComponent<LayoutProps> = ({ children }) => {
  return (
    <>
      <Head>
        <title>Manual Interactivo</title>
        <meta name="Manual Interactivo" content="Infraestructura Complementaria" />
        <link rel="icon" href="/img/logoSolo.png" />
      </Head>
      {children}
    </>
  );
}

export default Layout;
