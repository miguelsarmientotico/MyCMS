import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import SectionMenu from '../../../components/layouts/menus/sectionMenu';
import ImageMenu from '../../../components/layouts/menus/imageMenu';
import IconMenu from '../../../components/layouts/menus/iconMenu';
import { GetServerSideProps } from 'next';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);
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
      <IconMenu/>
  );
}

FileSection.key=5;
FileSection.layout = MainMenu;

export default FileSection;
