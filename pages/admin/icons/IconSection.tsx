import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import SectionMenu from '../../../components/layouts/menus/sectionMenu';
import ImageMenu from '../../../components/layouts/menus/imageMenu';
import IconMenu from '../../../components/layouts/menus/iconMenu';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import ListIcons from 'components/icons/ListIcons';
import { getIcons } from 'api/FetchData/icons/IconsService';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);
  
  if (session) {
    const icons = await getIcons(session?.accessToken);
    return {
      props: {
        session,
        icons
      }
    }
  }
  else {
    return {
       redirect: {
        destination: `/login?origin=${context.resolvedUrl}`,
        permanent: false,
      },
    }
  }
}

const FileSection = ({ icons }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  return (
      <ListIcons iconsData={icons}/>
  );
}

FileSection.key=5;
FileSection.layout = MainMenu;

export default FileSection;
