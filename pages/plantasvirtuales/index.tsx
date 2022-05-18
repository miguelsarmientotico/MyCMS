import React, { useState, useEffect } from 'react';
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import { GetServerSideProps } from 'next';
import useCustomSession from 'hooks/useCustomSession';
import { desencryptar, encryptar } from "api/Utils/EncryptarJS";
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);
  const path = context.query.path;
  if (session) {
    return {
      props: {
        path,
      }
    }
  } else {
    return {
       redirect: {
        destination: `/login?origin=${context.resolvedUrl}`,
        permanent: false,
      },
    }
  }

}
const PlantasVirtuales = ({ path }: any) => {
  const { session, router } = useCustomSession('login');

  const urlPlanta = (path: any) => {
    let token = session?.accessToken;
    let tokenEncryptado = encryptar(token);
    let encodeTokenEncryptado = encodeURIComponent(tokenEncryptado);
    let url = `${path}?key=${encodeTokenEncryptado}`;
    console.log("URL", url);
    return path ? url : "#"
  }


  return <div className='iframe-container'>
      <iframe src={urlPlanta(path)} frameBorder="0" className='w-full h-full'></iframe>
    </div>
  
}

(PlantasVirtuales as PageWithLayoutType).layout = MainLayout;
export default PlantasVirtuales;
