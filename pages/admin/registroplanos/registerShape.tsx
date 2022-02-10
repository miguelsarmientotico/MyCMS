import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import TableShape from '../../../components/elements/tables/tableShape';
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
function RegisterShape() {
  return (
      <TableShape/>
  );
}
RegisterShape.key = 9;
RegisterShape.layout = MainMenu;

export default RegisterShape;
