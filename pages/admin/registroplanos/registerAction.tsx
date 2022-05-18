import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import TableAction from '../../../components/elements/tables/tableAction';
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
function RegisterAction() {
  return (
      <TableAction/>
  );
}
RegisterAction.key = 10;
RegisterAction.layout = MainMenu;

export default RegisterAction;
