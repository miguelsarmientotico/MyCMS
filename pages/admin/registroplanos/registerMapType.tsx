import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import TableMapType from '../../../components/elements/tables/tableMapType';

import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';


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
        destination: `/login?origin=${context.resolvedUrl}`,
        permanent: false,
      },
    }
  }
}

function RegisterMapType() {
  return (
      <TableMapType/>
  );
}

RegisterMapType.key = 6;
RegisterMapType.layout = MainMenu;

export default RegisterMapType;
