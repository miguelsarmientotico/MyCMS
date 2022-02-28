import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import TableProcedure from '../../../components/elements/tables/tableProcedure';

import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/client';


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

function RegisterProcedure() {
  return (
      <TableProcedure/>
  );
}
RegisterProcedure.key = 5;
RegisterProcedure.layout = MainMenu;

export default RegisterProcedure;
