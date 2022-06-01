import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import ListIcons from 'components/admin/icons/ListIcons';
import { getIcons } from 'api/FetchData/icons/IconsService';
import { hasPermissionRole, redirectError403 } from 'api/Utils/UtilPermissions';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);
  
  const getPropsData = async (session: any) => {
    const icons = await getIcons(session?.accessToken);
    return {
      props: {
        session,
        icons
      }
    }
  }

  if (session) {
    let pathname = context.resolvedUrl;
    if (hasPermissionRole(pathname, session.rol)) {
      return getPropsData(session);
    } else {
      return redirectError403();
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
