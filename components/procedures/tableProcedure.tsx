import React, { useState, useRef, useEffect } from 'react';
import { classNames } from 'primereact/utils';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';
import { Toolbar } from 'primereact/toolbar';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import type { Procedure } from 'types/ProcedureTypes';

import { createProcedures, deleteProcedureById, editProcedureById, getProceduresByFile } from 'api/FetchData/procedures/ProceduresService';
import { useGetCustomSession } from 'hooks/useCustomSession';
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner';
import ModalCreateProcedure from './ModalCreateProcedure';
import ModalEditProcedure from './ModalEditProcedure';
import { useRouter } from 'next/router';
import Link from 'next/link';
import ModalDelete from 'components/elements/modals/ModalDelete';
import ModalDeleteSelected from 'components/elements/modals/ModalDeleteSelected';
import { CustomButtonDelete, CustomButtonEdit, CustomButtonShowLink } from 'components/elements/buttons/CustomButtonActionsBody';
import { CustomTableActions, CustomTableHeader, CustomTableToolbar } from 'components/elements/tables/CustomTable';
import { CustomButtonCreate, CustomButtonDeleteToolbar } from 'components/elements/buttons/CustomButtons';
import { tableCurrentPageReportTemplate, tableEmptyMessage, tableResponsiveLayout, tableRows, tableRowsPerPageOptions, tableSize, tablePaginatorTemplate } from 'types/Constantes';



const TableProcedure = ({ procedures }: any) => {
  const router = useRouter();
  let emptyProduct: Procedure = {
    id: null,
    name: "",
    code: "",
    file_id: "",
  };

  const [stateLoading, setStateLoading] = useState<boolean>(false);
  const session = useGetCustomSession();
  const [visibleCreate, setVisibleCreate] = useState(false);
  const [visibleEdit, setVisibleEdit] = useState(false);
  const [visibleDelete, setVisibleDelete] = useState(false);
  const [visibleDeleteSelected, setVisibleDeleteSelected] = useState(false);

  const [dataTable, setDataTable] = useState(procedures);
  const [procedure, setProcedure] = useState<Procedure>(emptyProduct);
  const [selectedItems, setSelectedItems] = useState<any>([]);
  const [globalFilter, setGlobalFilter] = useState<null | string>(null);

  const toast = useRef<any>(null);
  const dt = useRef(null);



  useEffect(() => {
    setDataTable(procedures);
  }, [procedures])

  const getDataAll = async () => {
    const file_id = router.query.file;
    const res = await getProceduresByFile(file_id, session?.accessToken);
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
  const saveData = async (procedure: any) => {
    setStateLoading(true);
    const responseOk = await createProcedures(procedure, session?.accessToken).catch(errorResponse)
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      setStateLoading(false);
      setVisibleCreate(false);
    }
  }

  const editData = async (id: any, procedure: any) => {
    setStateLoading(true);
    const responseOk = await editProcedureById(id, procedure, session?.accessToken).catch(errorResponse);
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      setStateLoading(false);
      setVisibleEdit(false);
    }
  }
  const deleteData = async () => {
    setStateLoading(true);
    await deleteProcedureById(procedure.id, session?.accessToken).catch(errorResponse);
    await getDataAll().catch(errorResponse);
    setStateLoading(false);
    setVisibleDelete(false);

  }

  const deleteSelectedData = async () => {
    setStateLoading(true);
    await Promise.all(selectedItems.map(async (procedure: any) => {
      await deleteProcedureById(procedure.id, session?.accessToken);
    })).catch(errorResponse);
    await getDataAll().catch(errorResponse);
    setSelectedItems([]);
    setStateLoading(false);
    setVisibleDeleteSelected(false);
  }


  const showCreate = () => {
    setProcedure(emptyProduct);
    setVisibleCreate(true);
  }

  const showEdit = (procedure: Procedure) => {
    setProcedure({ ...procedure });
    setVisibleEdit(true);
  }
  const showDelete = (procedure: Procedure) => {
    setProcedure({ ...procedure });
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
    return (
      <CustomTableActions>
        <CustomButtonShowLink
          href={{
            pathname: '/procedures/maps',
            query: { procedure: rowData.id }
          }}
          label="Ver Detalles"
        />
        <CustomButtonEdit onClick={() => showEdit(rowData)} />
        <CustomButtonDelete onClick={() => showDelete(rowData)} />
      </CustomTableActions>
    );
  }


  /**
   * Buscador
   */
  const header = (
    <CustomTableHeader title='Procedimientos' setGlobalFilter={(e: any) => setGlobalFilter(e.currentTarget.value)} />
  );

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
                  <DataTable
                    ref={dt}
                    value={dataTable}
                    selection={selectedItems}
                    onSelectionChange={(e) => setSelectedItems(e.value)}
                    dataKey="id"
                    paginator
                    rows={tableRows}
                    rowsPerPageOptions={tableRowsPerPageOptions}
                    paginatorTemplate={tablePaginatorTemplate}
                    currentPageReportTemplate={tableCurrentPageReportTemplate}
                    emptyMessage={tableEmptyMessage}
                    globalFilter={globalFilter}
                    header={header}
                    responsiveLayout={tableResponsiveLayout}
                    size={tableSize}
                  >
                    <Column selectionMode="multiple" headerStyle={{ width: '3rem' }}></Column>
                    <Column field="code" header="Code" sortable style={{ minWidth: '12rem', maxWidth: '12rem', fontSize: '15px', margin: '1px', padding: '1px' }}></Column>
                    <Column field="name" header="Name" sortable style={{ minWidth: '16rem', maxWidth: '20rem', fontSize: '15px', margin: '1px', padding: '1px' }}></Column>
                    <Column body={(rowData) => actionBody(rowData)}  style={{ minWidth: '10rem', margin: '1px', padding: '1px' }}></Column>
                  </DataTable>
                }
              </div>

              <ModalCreateProcedure
                visible={visibleCreate}
                createProcedure={saveData}
                close={hideCreate}
              />
              <ModalEditProcedure
                procedure={procedure}
                visible={visibleEdit}
                editData={editData}
                close={hideEdit}
              />

              <ModalDelete
                item={procedure}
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

export default TableProcedure;
