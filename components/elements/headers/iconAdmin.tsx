import { SearchIcon } from '@heroicons/react/outline';
import Image from 'next/image';
const IconAdmin = ()=>{
  return (
    <div className="relative flex items-center justify-center flex-grow lg:invisible ">
        {/**Search*/}
        <div className="absolute flex items-center w-3/6 h-10 ">
          <Image src="/img/anglo-american-logo-white.svg" alt="Logo" layout="fill" objectFit="contain" />
        </div>
      </div> 
  );
}
export default IconAdmin;
