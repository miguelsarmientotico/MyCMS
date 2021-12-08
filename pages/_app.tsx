import React, {ReactNode} from 'react';
import '../styles/globals.css'
import '../styles/index.css'
import '../styles/customRadio.css'
import '../styles/text.css'
import '../styles/DataTableDemo.css'
import 'react-multi-carousel/lib/styles.css'
import 'primereact/resources/themes/tailwind-light/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import PageWithLayoutType  from '../types/pageWithLayout';
import {Provider} from "next-auth/client"

interface AppLayoutProps{
  Component: PageWithLayoutType,
  pageProps: any
  children: ReactNode
}

const MyApp:React.FunctionComponent<AppLayoutProps> = ({ Component, pageProps, children }) => {

  const Layout = Component.layout || children;

  return (
    <Provider session={pageProps.session} options={
      {clientMaxAge:60*55}
    }>
      <Layout><Component {...pageProps} /></Layout>
    </Provider>
  )
  
}

export default MyApp;
