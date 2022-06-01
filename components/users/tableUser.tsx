import React, { useState, useRef, useEffect } from 'react';
import { Toast } from 'primereact/toast';
import { Toolbar } from 'primereact/toolbar';

import { useGetCustomSession } from 'hooks/useCustomSession';
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner';
import { useRouter } from 'next/router';
import ModalDelete from 'components/elements/modals/ModalDelete';
import ModalDeleteSelected from 'components/elements/modals/ModalDeleteSelected';
import { CustomButtonDelete, CustomButtonEdit, CustomButtonShow, CustomButtonShowLink } from 'components/elements/buttons/CustomButtonActionsBody';
import { CustomDataTable, CustomDataTableColums, CustomTableActions, CustomTableToolbar } from 'components/elements/tables/CustomTable';
import { CustomButtonCreate, CustomButtonDeleteToolbar } from 'components/elements/buttons/CustomButtons';
import ModalCreateUser from './modals/ModalCreateUser';
import ModalEditUser from './modals/ModalEditUser';
import { createUser, deleteUsersById, editUser, getUsersAll } from 'api/FetchData/evaluations/UserService';
import { Badge } from 'primereact/badge';
import ModalDetailUser from './modals/ModalDetailUser';
import AccessControl from 'components/AccessControl';
import { EnumPermission } from 'api/Utils/UtilPermissions';

interface User {
  id?: number | null;
  name: string;
  surname: string;
  phone: string;
  email: string;
  role_id: string;
}
const TableUser = ({ users }: any) => {
  const router = useRouter();
  let emptyProduct = {
    id: null,
    name: "",
    surname: "",
    phone: "",
    email: "",
    role_id: ""
  };

  const [stateLoading, setStateLoading] = useState<boolean>(false);
  const session = useGetCustomSession();
  const [visibleDetail, setVisibleDetail] = useState(false);
  const [visibleCreate, setVisibleCreate] = useState(false);
  const [visibleEdit, setVisibleEdit] = useState(false);
  const [visibleDelete, setVisibleDelete] = useState(false);
  const [visibleDeleteSelected, setVisibleDeleteSelected] = useState(false);

  const [dataTable, setDataTable] = useState(users);
  const [user, setUser] = useState<User>(emptyProduct);
  const [selectedItems, setSelectedItems] = useState<any>([]);

  const toast = useRef<any>(null);

  useEffect(() => {
    setDataTable(users);
  }, [users])

  const getDataAll = async () => {
    
    const res = await getUsersAll(session?.accessToken);
    const data = await res.data;
    setDataTable(data.data);
  }

  const hideCreate = () => {
    setVisibleCreate(false);
  }
  const hideEdit = () => {
    setVisibleEdit(false);
  }
  const hideDelete = () => {
    setVisibleDelete(false);
  }
  const hideDeleteSelected = () => {
    setVisibleDeleteSelected(false);
  }

  const errorResponse = (message: any) => {
  
    setStateLoading(false);
    toast.current.show({ severity: 'error', summary: 'Error', detail: message, life: 2000 });
  };
  const saveData = async (user: any) => {
    setStateLoading(true);
    const responseOk = await createUser(user, session?.accessToken).catch(errorResponse)
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      setStateLoading(false);
      setVisibleCreate(false);
    }
  }

  const editData = async (id: any, user: any) => {
    
    setStateLoading(true);
    const responseOk = await editUser(id, user, null).catch(errorResponse);
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      setStateLoading(false);
      setVisibleEdit(false);
    }
  }
  const deleteData = async () => {
    setStateLoading(true);
    await deleteUsersById(user.id, session?.accessToken).catch(errorResponse);
    await getDataAll().catch(errorResponse);
    setStateLoading(false);
    setVisibleDelete(false);
  }

  const deleteSelectedData = async () => {
    setStateLoading(true);
    await Promise.all(selectedItems.map(async (user: any) => {
      await deleteUsersById(user.id, session?.accessToken);
    })).catch(errorResponse);
    await getDataAll().catch(errorResponse);
    setSelectedItems([]);
    setStateLoading(false);
    setVisibleDeleteSelected(false);
  }


  const showCreate = () => {
    setUser(emptyProduct);
    setVisibleCreate(true);
  }

  const showDetail = (user: User) => {
    setUser({ ...user });
    setVisibleDetail(true);
  }
  const showEdit = (user: User) => {
    setUser({ ...user });
    setVisibleEdit(true);
  }
  const showDelete = (user: User) => {
    setUser({ ...user });
    setVisibleDelete(true);
  }
  const showDeleteSelected = () => {
    setVisibleDeleteSelected(true);
  }


  const leftToolbarTemplate = () => {
    return (
      <CustomTableToolbar>
        <CustomButtonCreate onClick={showCreate} />
        <CustomButtonDeleteToolbar onClick={showDeleteSelected} disabled={!selectedItems || !selectedItems.length} />
      </CustomTableToolbar>
    )
  }

  /**
   * Botones de Opciones de cada umo de los elementos de la tabla
   */
  const actionBody = (rowData: any) => {
    //<button className="px-2 py-1 text-white bg-blue-500 rounded-2xl" onClick={() => viewProcedure(rowData)} >


    let permissions: any = session?.permissions;
    return (
      <CustomTableActions>
        <AccessControl permission={EnumPermission.USERS_SHOW} permissions={permissions}>
          <CustomButtonShow onClick={() => showDetail(rowData)}></CustomButtonShow>
        </AccessControl>
        <AccessControl permission={EnumPermission.USERS_EDIT} permissions={permissions}>
          <CustomButtonEdit onClick={() => showEdit(rowData)} />
        </AccessControl>

        <AccessControl permission={EnumPermission.USERS_DELETE} permissions={permissions}>
          <CustomButtonDelete onClick={() => showDelete(rowData)} />
        </AccessControl>

      </CustomTableActions>
    );
  }

  const columns: CustomDataTableColums[] = [
    {
      name: 'name',
      title: 'NOMBRE',
    },
    {
      name: 'surname',
      title: 'APELLIDOS',
    },
    {
      name: 'email',
      title: 'EMAIL'
    },
    {
      name: 'role_to_string', // Valor que se inserta en el servicio getUsers
      title: "ROL",
      body: (rowData: any) => {
        return <> {rowData.role_to_string}</>
      }
    },
    {
      name: 'sso_to_string',  // Valor que se inserta en el servicio getUsers
      title: 'AUTENTICACIÓN',
      body: (rowData: any) => {
        return <div className='text-center'>{rowData?.sso === 1 ?
          <Badge value={rowData.sso_to_string} className="mr-2" severity="info"></Badge>
          :
          <Badge value={rowData.sso_to_string} className="mr-2" severity="success"></Badge>
        }</div>
      }
    }

  ];


  if (!dataTable) return <p>Loading...</p>
  return (
    <>
      <CustomSpinner state={stateLoading} />
      <div className="w-full h-screen">
        <div className='px-5'>

          <div className="table-responsive-prime p-5 overflow-y-auto border-2 shadow-2xl rounded-xl">
            <div className="datatable-crud-demo">
              <Toast ref={toast} />
              <div className="card">
                <Toolbar className="p-mb-4" left={leftToolbarTemplate} ></Toolbar>
                {dataTable &&
                  <CustomDataTable
                    titulo="USUARIOS"
                    value={dataTable}
                    selection={selectedItems}
                    onSelectionChange={(e: any) => setSelectedItems(e.value)}
                    actions={actionBody}
                    colums={columns}
                  >

                  </CustomDataTable>
                }
              </div>

              <ModalCreateUser
                visible={visibleCreate}
                createData={saveData}
                close={hideCreate}
              />
              <ModalDetailUser user={user} visible={visibleDetail} close={() => setVisibleDetail(false)} />
              <ModalEditUser
                user={user}
                visible={visibleEdit}
                editData={editData}
                close={hideEdit}
              />

              <ModalDelete
                item={user}
                itemLabel={'name'}
                deleteData={deleteData}
                visible={visibleDelete}
                close={hideDelete}
              />

              <ModalDeleteSelected
                items={selectedItems}
                itemLabel={'name'}
                visible={visibleDeleteSelected}
                close={hideDeleteSelected}
                deleteSelectedData={deleteSelectedData}
              />
            </div>
          </div>
        </div>

      </div>
    </>
  );
}

export default TableUser;
