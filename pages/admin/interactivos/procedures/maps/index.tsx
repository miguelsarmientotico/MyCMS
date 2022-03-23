import React from 'react';
// layout for page
import MainMenu from 'components/layouts/menus/mainMenu';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import useCustomSession from 'hooks/useCustomSession';

import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import { getMapsByProcedure } from 'api/FetchData/procedures/MapService';
import TableMap from 'components/procedures/maps/tableMap';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';


export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);
  const procedure_id = context.query.procedure;

  if (session && procedure_id) {
    const res = await getMapsByProcedure(procedure_id, session.accessToken);
    const data = await res.data;
    return {
      props: {
        maps: data.data,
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
const RegisterProcedure  = ({ maps }: InferGetServerSidePropsType<typeof getServerSideProps>) => {

  const { session, router } = useCustomSession('login')
  return (
    <div>
      <div className='mx-6'>
        <div className='text-3xl dark:text-white text-black font-bold'>Planos</div>
        <div className='w-full h-1 dark:bg-white bg-gray-900'></div>
        <div className='my-2 mb-5'>
          <CustomButtonBack />
        </div>
      </div>  
      <TableMap maps={maps} />
    </div>
  );
}
RegisterProcedure.key = 5;
RegisterProcedure.layout = MainMenu;

export default RegisterProcedure;
