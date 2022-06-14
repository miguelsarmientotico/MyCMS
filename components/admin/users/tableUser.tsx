import React, { useState, useRef, useEffect } from 'react';
import { Toast } from 'primereact/toast';
import { Toolbar } from 'primereact/toolbar';
import { useGetCustomSession } from 'hooks/useCustomSession';
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner';
import { useRouter } from 'next/router';
import ModalDelete from 'components/elements/modals/ModalDelete';
import ModalDeleteSelected from 'components/elements/modals/ModalDeleteSelected';
import { CustomButtonDelete, CustomButtonEdit, CustomButtonShow, CustomButtonShowLink } from 'components/elements/buttons/CustomButtonActionsBody';
import { CustomDataTable, CustomDataTableColums, CustomTableActions, CustomTableHeader, CustomTableToolbar } from 'components/elements/tables/CustomTable';
import { CustomButtonCreate, CustomButtonDeleteToolbar } from 'components/elements/buttons/CustomButtons';
import ModalCreateUser from './modals/ModalCreateUser';
import ModalEditUser from './modals/ModalEditUser';
import { createUser, deleteUsersById, editUser, getUsersAllPaginate } from 'api/FetchData/evaluations/UserService';
import { Badge } from 'primereact/badge';
import ModalDetailUser from './modals/ModalDetailUser';
import { tableRows } from 'types/Constantes';

import { CustomDataTableLazy } from 'components/elements/tables/CustomTableLazy';
import CustomInputSearch from 'components/evaluations/admin/forms/CustomInputSearch';
import { EnumTypeSSO, User, UserStore } from 'types/Users/Users';
import { TypeSSO } from './utils/TypeSSO';

interface PropsTableUser2 {
  usersPaginate: { usuarios: any[], total: number };
}

const emptyUser: User = {
  id: 0,
  name: "",
  surname: "",
  phone: "",
  email: "",
  roles: [],
  role_to_string: "",
  sso_to_string: "",
  sso: EnumTypeSSO.EMAIL,
};

const TableUser = ({ usersPaginate }: PropsTableUser2) => {
  const router = useRouter();
  const session = useGetCustomSession();
  const [data, setData] = useState<User[]>(usersPaginate.usuarios);
  const [loading, setLoading] = useState(false);
  const [totalRecords, setTotalRecords] = useState(usersPaginate.total);

  const [selectedItems, setSelectedItems] = useState<User[]>([]);
  const [lazyParams, setLazyParams] = useState({
    first: 0,
    rows: tableRows,
    page: 0,
  });

  const [stateLoading, setStateLoading] = useState<boolean>(false);
  const [visibleDetail, setVisibleDetail] = useState(false);
  const [visibleCreate, setVisibleCreate] = useState(false);
  const [visibleEdit, setVisibleEdit] = useState(false);
  const [visibleDelete, setVisibleDelete] = useState(false);
  const [visibleDeleteSelected, setVisibleDeleteSelected] = useState(false);

  const [user, setUser] = useState<User>(emptyUser);
  const [search, setSearch] = useState("");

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

  const toastOk = () => {
    toast.current.show({ severity: 'success', summary: 'Exito', detail: 'Los cambios se guardaron', life: 2000 });
  }

  const saveData = async (user: UserStore) => {
    setStateLoading(true);
    const responseOk = await createUser(user, session?.accessToken).catch(errorResponse)
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      toastOk();
      setStateLoading(false);
      setVisibleCreate(false);
    }
  }

  const editData = async (id: number, user: UserStore) => {
    setStateLoading(true);
    const responseOk = await editUser(id, user, session?.accessToken).catch(errorResponse);
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      toastOk()
      setStateLoading(false);
      setVisibleEdit(false);
    }
  }

  const deleteData = async () => {
    setStateLoading(true);
    const rptaOk = await deleteUsersById(user.id, session?.accessToken).catch(errorResponse);
    if (rptaOk) {
      await getDataAll().catch(errorResponse);
      toastOk();
      setStateLoading(false);
      setVisibleDelete(false);
    }
  }

  const deleteSelectedData = async () => {
    setStateLoading(true);
    await Promise.all(selectedItems.map(async (user) => {
      await deleteUsersById(user.id, session?.accessToken);
    })).catch(errorResponse);
    await getDataAll().catch(errorResponse);
    setSelectedItems([]);
    setStateLoading(false);
    setVisibleDeleteSelected(false);
  }


  const showCreate = () => {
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


  const actionBody = (rowData: User) => {
    return (
      <CustomTableActions>
        <CustomButtonShow onClick={() => showDetail(rowData)}></CustomButtonShow>
        <CustomButtonEdit onClick={() => showEdit(rowData)} />
        <CustomButtonDelete onClick={() => showDelete(rowData)} />
      </CustomTableActions>
    );
  }

  const handleSearch = (value: string) => {
    setLazyParams({ ...lazyParams, page: 0, first: 0 });
    setSearch(value);
  }

  const loadLazyData = () => {
    setLoading(true)
    getDataAll().finally(() => { setLoading(false) });
  }

  const getDataAll = async () => {
    const pagination = {
      rows: lazyParams.rows,
      page: lazyParams.page + 1,
      search,
    }
    const res = await getUsersAllPaginate(session?.accessToken, pagination);
    setData(res.usuarios);
    setTotalRecords(res.total);
  }


  useEffect(() => {
    loadLazyData();
  }, [lazyParams]);

  const onPage = (event: any) => {
    setLazyParams(event);
  }
  const toast = useRef<any>(null);

  const leftToolbarTemplate = () => {
    return (
      <CustomTableToolbar>
        <CustomButtonCreate onClick={showCreate} />
        <CustomButtonDeleteToolbar onClick={showDeleteSelected} disabled={!selectedItems || !selectedItems.length} />
      </CustomTableToolbar>
    )

  }
  const rightToolbarTemplate = () => {
    return (
      <CustomTableToolbar>
        <CustomInputSearch onSubmit={handleSearch} />
      </CustomTableToolbar>
    )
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
      name: 'role_to_string',
      title: "ROL",
      body: (rowData: User) => {
        return <> {rowData.role_to_string}</>
      }
    },
    {
      name: 'sso_to_string', 
      title: 'AUTENTICACIÓN',
      body: (rowData: User) => {
        return <div className='text-center'>
          <TypeSSO user={rowData} />
        </div>
      }
    }

  ];

  return (
    <>
      <CustomSpinner state={stateLoading} />
      <div className="w-full h-screen">
        <div className='px-5'>
          <div className="table-responsive-prime p-5 overflow-y-auto border-2 shadow-2xl rounded-xl">
            <div className="datatable-crud-demo">
              <Toast ref={toast} />
              <div className="card">
                <Toolbar className="p-mb-4" left={leftToolbarTemplate} right={rightToolbarTemplate}></Toolbar>
                <CustomDataTableLazy
                  titulo='Usuarios'
                  search={search}
                  value={data}
                  lazyParams={lazyParams}
                  totalRecords={totalRecords}
                  onPage={onPage}
                  loading={loading}
                  selection={selectedItems}
                  onSelectionChange={(e: any) => setSelectedItems(e.value)}
                  actions={actionBody}
                  colums={columns}
                />
              </div>

            </div>
          </div>
        </div>
        <ModalCreateUser
          visible={visibleCreate}
          createData={saveData}
          close={hideCreate}
        />
        <ModalDetailUser
          user={user}
          visible={visibleDetail}
          close={() => setVisibleDetail(false)} />

        <ModalEditUser
          user={user}
          visible={visibleEdit}
          editData={editData}
          close={hideEdit}
        />

        <ModalDelete
          item={user}
          itemLabel={'email'}
          deleteData={deleteData}
          visible={visibleDelete}
          close={hideDelete}
        />
        <ModalDeleteSelected
          items={selectedItems}
          itemLabel={'email'}
          visible={visibleDeleteSelected}
          close={hideDeleteSelected}
          deleteSelectedData={deleteSelectedData} />

      </div>
    </>
  );
}

export default TableUser;
