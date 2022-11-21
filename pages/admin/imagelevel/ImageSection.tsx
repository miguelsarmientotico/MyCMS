import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import SectionMenu from '../../../components/layouts/menus/sectionMenu';
import ImageMenu from '../../../components/layouts/menus/imageMenu';
import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/client';
import Head from 'next/head';


export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);
  if (session) {
    return {
      props: {
        session
      }
    }
  }
  else {
    return {
      redirect: {
        destination: '/login',
        permanent: false,
      },
    }
  }
}

function FileSection() {
  return (
    <>
      <Head>
        <title>Gestión de Imágenes</title>
        <meta name="Gestión de imagenes" content="Gestion de imagenes por nivel" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <ImageMenu />
    </>
  );
}

FileSection.key=2;
FileSection.layout = MainMenu;

export default FileSection;
