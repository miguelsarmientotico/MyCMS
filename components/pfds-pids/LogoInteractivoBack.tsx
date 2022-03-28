import Link from "next/link";
import { useRouter } from "next/router";
import { Url, UrlObject } from 'url';
interface PropsLogoInteractivoBack {
  href: UrlObject;
}
export const LogoInteractivoBack = () => {
  const router = useRouter();
 return <div className='pids-container-logo'>
    {/* <Link href={href}>
      <a >
        <i className='pi pi-arrow-circle-left'></i>
        <img alt="logo" src="/img/logo2.png" className="pids-logo mx-2"></img>
      </a>
    </Link> */}
    <button onClick={()=>{
      router.back();
    }}>
      
        <i className='pi pi-arrow-circle-left'></i>
        <img alt="logo" src="/img/logo2.png" className="pids-logo mx-2"></img>
      
    </button>
  </div>;
}