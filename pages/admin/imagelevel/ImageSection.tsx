import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import SectionMenu from '../../../components/layouts/menus/sectionMenu';
import ImageMenu from '../../../components/layouts/menus/imageMenu';
import { GetServerSideProps } from 'next';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import { hasPermissionRole, redirectError403 } from 'api/Utils/UtilPermissions';


export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);
  const getPropsData = async (session: any) => {
    return {
      props: {
        session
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

function FileSection() {
  return (
      <ImageMenu/>
  );
}

FileSection.key=4;
FileSection.layout = MainMenu;

export default FileSection;
