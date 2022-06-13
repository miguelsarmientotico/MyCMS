import React from 'react'
import { Sidebar } from 'primereact/sidebar';
import Footer from 'components/Footer';

type PropsFooterSidebar = {
  children?: any;
}
const FooterSidebar = ({ children }: PropsFooterSidebar) => {

  return (
    <div className="rounded-br-md absolute bottom-0 right-0 w-full bg-var2-pantone-inco h-14">
      <div className="text-white w-full h-full flex items-center justify-center">
        {children}
      </div>
    </div>
  )
}

export default FooterSidebar