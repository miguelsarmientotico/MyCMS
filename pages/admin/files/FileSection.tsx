import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import SectionMenu from '../../../components/layouts/menus/sectionMenu';
import OptionMenu from '../../../components/layouts/menus/optionMenu';
import ViewFilesMenu from '../../../components/layouts/menus/viewFilesMenu';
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
        <title>Admin. Documentos</title>
        <meta name="description" content="Admin" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <OptionMenu />
    </>
  );
}
FileSection.key=1;
FileSection.layout = MainMenu;

export default FileSection;
