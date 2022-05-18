import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import OptionMenu from '../../../components/layouts/menus/optionMenu';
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
        destination: `/login?origin=${context.resolvedUrl}`,
        permanent: false,
      },
    }
  }
}

function FileSection() {
  return (
    <OptionMenu/>
  );
}

FileSection.key=3;
FileSection.layout = MainMenu;

export default FileSection;
