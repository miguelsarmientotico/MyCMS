
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import Pagination from 'components/evaluations/pagination/Pagination';
import { getSession, useSession } from 'next-auth/client';
import { useRouter } from 'next/router';
import SearchAdmin from 'components/elements/searchs/searchAdmin';
import HeaderAdmin from 'components/elements/headers/headerAdmin'; 


import { Button } from 'primereact/button';
import { confirmDialog } from 'primereact/confirmdialog';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';
import React, { useEffect, useRef, useState } from 'react'
import { InputText } from 'primereact/inputtext';
import { Badge } from 'primereact/badge';
import UserDetailModal from 'components/users/UserDetailModal';
import UserCreateModal from 'components/users/UserCreateModal';
import UserEditModal from 'components/users/UserEditModal';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { deleteUsersById, getUsersAll } from 'api/FetchData/evaluations/UserService';
import searchAdmin from 'components/elements/searchs/searchAdmin';
import headerAdmin from 'components/elements/headers/headerAdmin';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);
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
        destination: '/login',
        permanent: false,
      },
    }
  }
}


const UsersManager = ({ dataUsers }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const [session, loading] = useSession();
  const [users, setUsers] = useState<any[]>(dataUsers);
  const Router = useRouter();
  const toast = useRef<any>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentTableData, setCurrentTableData] = useState<any>([]);

  const PageSize = 20;

  const [currentUser, setCurrentUser] = useState<any>();
  const [stateDetail, setStateDetail] = useState(false);
  const [stateEdit, setStateEdit] = useState(false);

  const [stateCreate, setStateCreate] = useState(false);

  const acceptToast = () => {
    // deleteUser();
    toast.current.show({ severity: 'info', summary: 'Confirmación', detail: 'Operacion Exitosa', life: 3000 });
  }
  const errorToast = (message: any = "Ocurrio un error") => {
    toast.current.show({ severity: 'error', summary: 'Error', detail: message, life: 2000 });
  }

  const errorResponse = ({ response }: any) => {
    errorToast();
  }
  const deleteUser = async (id: any) => {
    deleteUsersById(id, session?.accessToken).then(data => {
      getUsers();
      acceptToast();
    }).catch(errorResponse);

  }
  const confirm2 = (id: any) => {
    confirmDialog({
      message: '¿Quieres borrar este registro?',
      header: 'Confirmacion de Eliminacion',
      icon: 'pi pi-info-circle',
      acceptClassName: 'p-button-danger',
      accept: () => deleteUser(id)
    });
  }

  const getUsers = async () => {
    const res = await getUsersAll(session?.accessToken);
    const payloadLevelData = await res.data;
    console.log(payloadLevelData);
    try {
      setUsers(payloadLevelData.data);
    } catch (err) {
      console.log(err)
    }
  }

  const onClick = (userItem: any) => {
    setStateDetail(true);
    setCurrentUser(userItem);
  }

  const openModalEditar = (userItem: any) => {
    setStateEdit(true);
    setCurrentUser(userItem);
  }

  const closeModalDetail = () => {
    setStateDetail(false);
  }
  const closeModalCreate = () => {
    setStateCreate(false);
  }
  const closeModalEdit = () => {
    setStateEdit(false);
  }

  const pagination = () => {
    if (validarPaginacion()) {
      const firstPageIndex = (currentPage - 1) * PageSize;
      const lastPageIndex = firstPageIndex + PageSize;
      users.slice(firstPageIndex, lastPageIndex);

      let data = users.slice(firstPageIndex, lastPageIndex);
      setCurrentTableData(data);
    } else {
      setCurrentPage(1);
    }
  }

  const validarPaginacion = () => {
    const firstPageIndex = (currentPage - 1) * PageSize;

    if (users.length > firstPageIndex) {
      return true;
    } else {
      return false;
    }
  }


  const onSuccessSave = () => {
    acceptToast();
    getUsers();
  }
  useEffect(() => {
    pagination();
  }, [currentPage, users])

  const ButtonEditar = (userItem: any) => {
    return userItem.sso ? (
      <button className="disabled:text-gray-300 disabled:opacity-50 cursor-not-allowed mx-4" disabled >
        Editar
      </button>
    )
      :
      (
        <button className="text-indigo-600 hover:text-indigo-900 mx-4" onClick={() => openModalEditar(userItem)}>
          Editar
        </button>
      )
  }
  const ButtonEliminar = (userItem: any) => {
    return userItem.sso ? (
      <button className="disabled:text-gray-300 disabled:opacity-50 cursor-not-allowed" disabled >
        Eliminar
      </button>
    )
      :
      (
        <button className="text-red-600 hover:text-red-800" onClick={() => confirm2(userItem.id)}>
          Eliminar
        </button>
      )
  }

  return (
    <div className="w-full  bg-white dark:bg-dark-option-general">
       <div className="flex flex-row items-center flex-none w-full h-24 ">
          <SearchAdmin/>
          <HeaderAdmin />
        </div>
      <div className="max-w-5xl mx-auto mt-4">

        <div className="grid grid-flow-col justify-items-end mb-1 mx-4">
          <div className="justify-self-start">
            <div className="font-bold text-2xl text-mainfontcolor mb-5 dark:text-white">
              Usuarios
            </div>
          </div>
          <div className="">
            <Button label="Crear" icon="pi pi-plus" className=" p-button-sm p-button-info" onClick={() => setStateCreate(true)} />
          </div>
        </div>
        <Toast ref={toast} />

        <div>
          <div className="flex flex-col">
            <div className="overflow-x-auto">
              <div className="py-2 align-middle inline-block min-w-full px-1">
                <div className="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50 dark:bg-dark-option-general">
                      <tr className='text-gray-500 dark:text-white'>
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider w-5/12"
                        >
                          Nombres Completos
                        </th>


                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider w-4/12"
                        >
                          Email
                        </th>
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider w-4/12"
                        >
                          Rol
                        </th>
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider w-4/12"
                        >
                          Autenticación
                        </th>
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider w-4/12"
                        >
                          Acciones
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200 dark:bg-dark-option-general">

                      {currentTableData && users.length == 0 && <tr>
                        <td colSpan={5} className='text-center  text-gray-500 p-3'>No hay usuarios que mostrar</td>
                      </tr>}
                      {currentTableData.map((userItem: any) => (

                        <tr key={userItem.id} className='text-gray-500 dark:text-white'>
                          <td className="px-6 py-4 whitespace-nowrap text-sm ">
                            {userItem?.name} {userItem?.surname}
                          </td>

                          <td className="px-6 py-4 whitespace-nowrap text-sm ">
                            {userItem.email}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm ">
                            {userItem?.roles[0]?.name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm ">
                            {userItem?.sso === 1 ?
                              <Badge value={"Azure"} className="mr-2" severity="info"></Badge>
                              :
                              <Badge value={"Correo"} className="mr-2" severity="success"></Badge>
                            }
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm ">
                            <button className="text-indigo-600 hover:text-indigo-900 " onClick={() => onClick(userItem)}>
                              Mostrar
                            </button>
                            {ButtonEditar(userItem)}
                            {ButtonEliminar(userItem)}

                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-center flex-1 mt-3">
          <Pagination
            className="pagination-bar"
            currentPage={currentPage}
            totalCount={users.length}
            pageSize={PageSize}
            onPageChange={(page: any) => setCurrentPage(page)}
          />
        </div>

        <UserDetailModal user={currentUser} visible={stateDetail} close={closeModalDetail}></UserDetailModal>
        <UserCreateModal visible={stateCreate} close={closeModalCreate} onSuccess={onSuccessSave} onError={errorToast}></UserCreateModal>
        <UserEditModal user={currentUser} visible={stateEdit} close={closeModalEdit} onSuccess={onSuccessSave} onError={errorToast}></UserEditModal>
      </div >

    </div>



  )
}


UsersManager.layout = MainMenu;
export default UsersManager;
