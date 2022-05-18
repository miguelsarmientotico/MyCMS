import React, { useState, useEffect } from 'react';
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import { Menubar } from 'primereact/menubar';
import Link from 'next/link';
import { menuBarPFD, tituloMenuBarPFD } from 'api/FetchData/staticInteractivo/PfdsMenuBar';
import { GetServerSideProps } from 'next';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import { TituloInteractivo } from 'components/pfds-pids/TituloInteractivo';
import { LogoInteractivoBack } from 'components/pfds-pids/LogoInteractivoBack';
import { ContenedorIframe } from 'components/pfds-pids/ContenedorIframe';
import Router from 'next/router';


export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);
  const idArea = context.query.id;
  const path = context.query.path;
  if (session) {
    return {
      props: {
        idArea,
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
const PFDS: React.FunctionComponent = ({ idArea, path }: any) => {

  const items = menuBarPFD(idArea, path);
  const nombre = tituloMenuBarPFD(path);

  const start = <LogoInteractivoBack />;
  const end = <TituloInteractivo titulo={nombre} />
  const ad = ContenedorIframe
  return (
    <div className='iframe-container'>
      <div className="pfds-pids-custom miframe-header">
        <div className="teck-pids miframe-header">
          <Menubar model={items} start={start} className="" end={end} />
        </div>
        <div className='iframe-body'>
          <iframe src={path} frameBorder="0" className='w-full h-full'></iframe>
        </div>
      </div>
    </div>
  )
}

(PFDS as PageWithLayoutType).layout = MainLayout;
export default PFDS;
