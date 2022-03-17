import React from 'react';
// layout for page
import MainMenu from 'components/layouts/menus/mainMenu';
import TableProcedure from 'components/procedures/tableProcedure';

import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';
import useCustomSession from 'hooks/useCustomSession';

import CustomButtonBack from 'components/elements/buttons/CustomButtonBack';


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
  const { session, router } = useCustomSession('login')
  return (
    <div>
      <div className='mx-6'>
        <div className='text-3xl dark:text-white text-black font-bold'>Procedimientos</div>
        <div className='w-full h-1 dark:bg-white bg-gray-900'></div>
        <div className='my-2 mb-5'>
          <CustomButtonBack />
        </div>
      </div>
      <TableProcedure />
    </div>
  );
}
RegisterProcedure.key = 5;
RegisterProcedure.layout = MainMenu;

export default RegisterProcedure;
