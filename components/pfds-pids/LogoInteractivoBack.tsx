import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { Url, UrlObject } from 'url';
interface PropsLogoInteractivoBack {
  href: UrlObject;
}
export const LogoInteractivoBack = () => {
  const router = useRouter();
  return <div className=''>
    {/* <Link href={href}>
      <a >
        <i className='pi pi-arrow-circle-left'></i>
        <img alt="logo" src="/img/logo2.png" className="pids-logo mx-2"></img>
      </a>
    </Link> */}
    <button onClick={() => {
      router.back();
    }}>
      <div className='flex justify-start items-center h-full'>
        <img src='/banner/left-arrow.png' className='h-8 w-auto cursor-pointer' />
        <div className='relative w-56 h-14 mr-5 ml-2 cursor-pointer' >
          <Image src={'/img/logo2.png'} layout='fill' />
        </div>
      </div>


    </button>
  </div>;
}