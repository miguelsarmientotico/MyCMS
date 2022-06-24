import React, { ReactNode } from 'react';
import Head from 'next/head'

import '../styles/globals.css'
import '../styles/index.css'
import '../styles/customRadio.css'
import '../styles/text.css'
import '../styles/DataTableDemo.css'
import '../styles/interactivos.css'
import '../styles/pagination.css'
import '../styles/evaluations.css'
import '../styles/menuInteractivo.css'
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css';
import "../styles/planos.css"
import '../styles/AreaStyles.css'

import 'react-multi-carousel/lib/styles.css'
import 'primereact/resources/themes/tailwind-light/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';

import PageWithLayoutType from '../types/pageWithLayout';

import { SessionProvider } from "next-auth/react";
import NProgress from "nprogress";
import nProgress from 'nprogress';
import 'nprogress/nprogress.css'
import Router from 'next/router';
import { UpdateTheme } from 'constants/ThemeDark/Theme';

import '@syncfusion/ej2-base/styles/material.css';
import '@syncfusion/ej2-icons/styles/material.css';
import '@syncfusion/ej2-buttons/styles/material.css';
import '@syncfusion/ej2-splitbuttons/styles/material.css';
import '@syncfusion/ej2-inputs/styles/material.css';
import '@syncfusion/ej2-lists/styles/material.css';
import '@syncfusion/ej2-navigations/styles/material.css';
import '@syncfusion/ej2-popups/styles/material.css';
import '@syncfusion/ej2-richtexteditor/styles/material.css';
import '../styles/DataTableUser.css'
import 'leaflet-draw/dist/leaflet.draw.css'
import 'leaflet/dist/leaflet.css'
import '../styles/customLeafLet.css'


import 'maptalks/dist/maptalks.css'
import 'maptalks';
import '../styles/customMaptalks.css'
interface AppLayoutProps {
  Component: PageWithLayoutType,
  pageProps: any
  children: ReactNode
}

const MyApp: React.FunctionComponent<AppLayoutProps> = ({ Component, pageProps, children }) => {
  React.useEffect(() => {
    UpdateTheme();
  }, []);
  NProgress.configure({ showSpinner: false });
  const Layout = Component.layout || children;
  Router.events.on('routeChangeStart', (url) => {
    NProgress.start()

  });
  Router.events.on('routeChangeComplete', (url) => {
    nProgress.done()
  });

  return (
    <SessionProvider session={pageProps.session} refetchInterval={9 * 60}>
      <Head>
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.7.1/dist/leaflet.css"
          integrity="sha512-xodZBNTC5n17Xt2atTPuE1HxjVMSvLVW9ocqUKLsCC5CXdbqCmblAshOMAS6/keqq/sMZMZ19scR4PsZChSR7A=="
          crossOrigin="" />
        <script src="https://unpkg.com/leaflet@1.7.1/dist/leaflet.js"
          integrity="sha512-XQoYMqMTK8LvdxXYG3nZ448hOEQiglfqkJs1NOQV44cWnUrBc8PkAOcXy20w0vlaXaVUearIOBhiXZ5V3ynxwA=="
          crossOrigin="">
        </script>
      </Head>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </SessionProvider>
  )

}

export default MyApp;
