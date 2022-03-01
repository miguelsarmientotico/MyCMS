import React, { ReactNode } from 'react';
import '../styles/globals.css'
import '../styles/index.css'
import '../styles/customRadio.css'
import '../styles/text.css'
import '../styles/DataTableDemo.css'
import '../styles/interactivos.css'
import '../styles/pagination.css'
import '../styles/reporte.css'
import '../styles/evaluations.css'

import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css';

import 'react-multi-carousel/lib/styles.css'
import 'primereact/resources/themes/tailwind-light/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import PageWithLayoutType from '../types/pageWithLayout';
import { Provider } from "next-auth/client"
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
    <Provider session={pageProps.session} options={
      { clientMaxAge: 60 * 55 }
    }>
      <Layout><Component {...pageProps} /></Layout>
    </Provider>
  )

}

export default MyApp;
