import Link from "next/link";
import { Url, UrlObject } from 'url';
interface PropsLogoInteractivoBack {
  titulo: any;
}
export const TituloInteractivo = ({ titulo }: PropsLogoInteractivoBack) => {
    return (<div className='titulo-pfd-pids'>{titulo}</div>);
  
}