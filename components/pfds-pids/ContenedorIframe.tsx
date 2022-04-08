import Link from "next/link";
import { Url, UrlObject } from 'url';

export const ContenedorIframe = ({ children }: any) => {
  return <div className='iframe-container'>
    <div className="pfds-pids-custom miframe-header">
      {children}
    </div>
  </div>


}