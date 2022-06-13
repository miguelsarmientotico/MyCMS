
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';

import React, { useEffect, useRef, useState } from 'react'
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { deleteUsersById, getUsersAll, getUsersAllPaginate } from 'api/FetchData/evaluations/UserService';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import useCustomSession from 'hooks/useCustomSession';
import TableUser from 'components/admin/users/tableUser';
import { HeaderHr, HeaderTitle } from 'components/elements/breadcrumb/Breadcrumb';
import { hasPermissionRole, redirectError403 } from 'api/Utils/UtilPermissions';
import TableUser2 from 'components/admin/users/tableUser2';


export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);

  const getPropsData = async (session: any) => {
    const usuariosPaginate = await getUsersAllPaginate(session?.accessToken);
    return {
      props: {
        dataUsers: usuariosPaginate
      }
    }
  }

  if (session) {
    let pathname = context.resolvedUrl;
    if (hasPermissionRole(pathname, session.rol)) {
      return getPropsData(session);
    } else {
      return redirectError403();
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


const UsersManager = ({ dataUsers }: InferGetServerSidePropsType<typeof getServerSideProps>) => {

  return (
    <>
      <div className='mx-8 mb-5'>
        <HeaderTitle title={"Usuarios"} />
        <HeaderHr />
      </div>
      <div className='overflow-y-auto'>
        <TableUser2 usersPaginate={dataUsers} />
      </div>
    </>
  )
}

UsersManager.key = 7;
UsersManager.layout = MainMenu;
export default UsersManager;
