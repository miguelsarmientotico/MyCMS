import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import TableCategory from '../../../components/elements/tables/tableCategory';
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

function RegisterCategory() {
  return (
      <TableCategory/>
  );
}

RegisterCategory.key = 8;
RegisterCategory.layout = MainMenu;

export default RegisterCategory;
