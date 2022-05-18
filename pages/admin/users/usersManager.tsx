
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import Pagination from 'components/evaluations/pagination/Pagination';
import { useRouter } from 'next/router';


import { Button } from 'primereact/button';
import { confirmDialog } from 'primereact/confirmdialog';
import { Toast } from 'primereact/toast';
import React, { useEffect, useRef, useState } from 'react'
import { Badge } from 'primereact/badge';

import UserCreateModal from 'components/users/UserCreateModal';
import UserEditModal from 'components/users/UserEditModal';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { deleteUsersById, getUsersAll } from 'api/FetchData/evaluations/UserService';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import useCustomSession from 'hooks/useCustomSession';
import TableUser from 'components/users/tableUser';
import { HeaderHr, HeaderTitle } from 'components/elements/breadcrumb/Breadcrumb';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);
  if (session) {
    const res = await getUsersAll(session.accessToken);
    const payload = await res.data;
    return {
      props: {
        dataUsers: payload.data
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


const UsersManager = ({ dataUsers }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
 
  return (
    <>
      <div className='mx-8 mb-5'>
        <HeaderTitle title={"Usuarios"} />
        <HeaderHr />
      </div>
      <div className='overflow-y-auto'>
      <TableUser users={dataUsers} />
      </div>
    </>
  )
}

UsersManager.key = 7;
UsersManager.layout = MainMenu;
export default UsersManager;
