import React, {ReactNode} from 'react';
import '../styles/globals.css'
import '../styles/index.css'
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
    <Provider session={pageProps.session}>
      <Layout><Component {...pageProps} /></Layout>
    </Provider>
  )
  
}

export default MyApp;
