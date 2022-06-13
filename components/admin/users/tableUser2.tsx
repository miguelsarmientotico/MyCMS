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
import { createUser, deleteUsersById, editUser, getUsersAll } from 'api/FetchData/evaluations/UserService';
import { Badge } from 'primereact/badge';
import ModalDetailUser from './modals/ModalDetailUser';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { tableCurrentPageReportTemplate, tableEmptyMessage, tablePaginatorTemplate, tableResponsiveLayout, tableRowsPerPageOptions } from 'types/Constantes';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';

interface PropsTableUser2 {
  users: any
}
const TableUser2 = ({ users }: PropsTableUser2) => {
  const router = useRouter();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [totalRecords, setTotalRecords] = useState(0);
  const [customers, setCustomers] = useState(null);
  const [selectAll, setSelectAll] = useState(false);
  const [selectedCustomers, setSelectedCustomers] = useState(null);
  const [selectedRepresentative, setSelectedRepresentative] = useState(null);
  const [globalFilter, setGlobalFilter] = useState<string>("");
  const [selectedItems, setSelectedItems] = useState<any>([]);
  const [lazyParams, setLazyParams] = useState({
    first: 0,
    rows: 10,
    page: 1,

  });


  const onSearch = () => {
    setLazyParams({ ...lazyParams });
  }

  const handleKeypress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    console.log(e.key);
    if (e.key === "Enter") {
      console.log("hola");
      onSearch();
    }
  }
  const header = (
    <div className="table-header">
      <h5 className="text-gray-600 mr-2">USUARIOS</h5>
    </div>
  );

  let loadLazyTimeout: any = null;
  const loadLazyData = () => {
    setLoading(true);
    if (loadLazyTimeout) {
      clearTimeout(loadLazyTimeout);
    }

    //imitate delay of a backend call
    loadLazyTimeout = setTimeout(() => {
      setData(users);
      setTotalRecords(100);
      setLoading(false);
    }, Math.random() * 1000 + 250);
  }
  useEffect(() => {
    loadLazyData();
  }, [users, lazyParams]);

  const onPage = (event: any) => {
    console.log(event);
    setLazyParams(event);
  }
  const toast = useRef<any>(null);
  const leftToolbarTemplate = () => {
    return (
      <CustomTableToolbar>
        <CustomButtonCreate onClick={() => { }} />
        <CustomButtonDeleteToolbar onClick={() => { }} disabled={!selectedItems || !selectedItems.length} />
      </CustomTableToolbar>
    )

  }
  const rightToolbarTemplate = () => {
    return (
      <CustomTableToolbar>
        <div className='flex inline'>
          <div className="p-inputgroup">

            <InputText placeholder="Buscar..." value={globalFilter}
              onChange={(e) => {
                setGlobalFilter(e.target.value);

              }}
              onKeyDown={(e) => handleKeypress(e)}
            />
            <Button icon="pi pi-search" className="p-button-primary" onClick={onSearch} />
          </div>
        </div>
      </CustomTableToolbar>
    )

  }
  return (
    <>
      <div className="w-full h-screen">
        <div className='px-5'>
          <div className="table-responsive-prime p-5 overflow-y-auto border-2 shadow-2xl rounded-xl">
            <div className="datatable-crud-demo">
              <Toast ref={toast} />
              <div className="card">
                <Toolbar className="p-mb-4" left={leftToolbarTemplate} right={rightToolbarTemplate}></Toolbar>
                <DataTable value={data} lazy dataKey="id"
                  selectionMode="checkbox"
                  paginator
                  first={lazyParams.first}
                  rows={5}
                  totalRecords={totalRecords}
                  onPage={onPage}
                  loading={loading}
                  selection={selectedItems}
                  onSelectionChange={(e: any) => setSelectedItems(e.value)}
                  header={header}
                  size="small"
                  rowsPerPageOptions={tableRowsPerPageOptions}
                  paginatorTemplate={tablePaginatorTemplate}
                  currentPageReportTemplate={tableCurrentPageReportTemplate}
                  emptyMessage={tableEmptyMessage}

                >
                  <Column selectionMode="multiple" headerStyle={{ width: '3em' }}></Column>
                  <Column field="name" header="NOMBRE" style={{ fontSize: "14px", padding: "6px" }} />
                  <Column field="surname" header="APELLIDO" style={{ fontSize: "14px", padding: "6px" }} />
                  <Column field="email" header="EMAIL" style={{ fontSize: "14px", padding: "6px" }} />
                  <Column field="role_to_string" header="ROL" style={{ fontSize: "14px", padding: "6px" }} />
                  <Column field="sso_to_string" header="AUTENTICACIÓN" style={{ fontSize: "14px", padding: "6px" }} />
                </DataTable>
              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}

export default TableUser2;
