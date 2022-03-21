import React from 'react';
// layout for page
import MainMenu from 'components/layouts/menus/mainMenu';
import TableProcedure from 'components/procedures/tableProcedure';

import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getSession } from 'next-auth/react';
import useCustomSession from 'hooks/useCustomSession';

import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import { getProcedures, getProceduresByFile } from 'api/FetchData/procedures/ProceduresService';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';


export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);
  const file_id = context.query.file;

  if (session && file_id) {
    const res = await getProceduresByFile(file_id, session.accessToken);
    const data = await res.data;
    return {
      props: {
        procedures: data.data,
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
const RegisterProcedure  = ({ procedures }: InferGetServerSidePropsType<typeof getServerSideProps>) => {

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
      <TableProcedure procedures={procedures} />
    </div>
  );
}
RegisterProcedure.key = 5;
RegisterProcedure.layout = MainMenu;

export default RegisterProcedure;
