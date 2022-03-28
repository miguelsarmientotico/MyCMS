import React, { useState, useEffect } from 'react';
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import { Menubar } from 'primereact/menubar';
import Link from 'next/link';
import { menuBarPFD } from 'api/FetchData/staticInteractivo/PfdsMenuBar';
import { GetServerSideProps } from 'next';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';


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
        destination: '/login',
        permanent: false,
      },
    }
  }


}
const PFDS: React.FunctionComponent = ({ idArea, path }: any) => {

  const items = menuBarPFD(idArea, path);


  const start =
    <div>
      <Link href={{ pathname: '/general', query: { id: idArea } }}>
        <a >
          <i className='pi pi-arrow-circle-left'></i>
          <img alt="logo" src="/img/logo2.png" className="pids-logo mx-2"></img>
        </a>
      </Link>

    </div>;

  return (
    <div className='iframe-container'>
      <div className="pfds-pids-custom miframe-header">
        <Menubar model={items} start={start} className="" />
      </div>
    </div>
  )
}

(PFDS as PageWithLayoutType).layout = MainLayout;
export default PFDS;
