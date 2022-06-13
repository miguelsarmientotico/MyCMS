import { CustomButtonShowLink } from 'components/elements/buttons/CustomButtonActionsBody';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import PageWithLayoutType from 'types/pageWithLayout';

import MainLayout from '../layouts/mainLayout';

const Error500: React.FunctionComponent = () => {
  const router = useRouter();

  return (<div className='w-full h-full'>
    <div className='relative' style={{ width: "100vw", height: "100vh" }} >
      <Image src={"/errors/404.svg"} layout="fill" objectFit="cover"></Image>
      <div className='flex items-center h-full  ' >
        <div className='-mt-40 z-10 ml-1 md:ml-5  bg-white px-2 py-1'>
          <div className='text-2xl md:text-4xl font-bold uppercase text-yellow-600'>
            Se produjo un error en el servidor, intentelo mas tarde.
          </div>
          <div className='mt-1'>
            <CustomButtonShowLink href={{ pathname: "/main" }} label="Ir a la Página Principal" />

          </div>
        </div>
      </div>
    </div>

  </div>)

}
(Error500 as PageWithLayoutType).layout = MainLayout;
export default Error500;
