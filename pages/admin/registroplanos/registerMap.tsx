import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import TableMap from '../../../components/elements/tables/tableMap';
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

function RegisterMap() {
  return (
      <TableMap/>
  );
}
RegisterMap.key = 7;
RegisterMap.layout = MainMenu;

export default RegisterMap;
