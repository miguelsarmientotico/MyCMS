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
import ModalDeleteProcedure from './table/ModalDeleteProcedure';
import ModalDeleteProcedures from './table/ModalDeleteProcedures';
import ModalCreateProcedure from './table/ModalCreateProcedure';
import ModalEditProcedure from './table/ModalEditProcedure';
import { useRouter } from 'next/router';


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
  const [viewDialog, setViewDialog] = useState(false);
  const [visibleCreate, setVisibleCreate] = useState(false);
  const [visibleEdit, setVisibleEdit] = useState(false);
  const [visibleDelete, setVisibleDelete] = useState(false);
  const [visibleDeleteSelected, setVisibleDeleteSelected] = useState(false);

  const [dataTable, setDataTable] = useState(procedures);
  const [procedure, setProcedure] = useState<Procedure>(emptyProduct);
  const [selectedItems, setSelectedItems] = useState<any>([]);
  const [globalFilter, setGlobalFilter] = useState<null | string>(null);

  const toast = useRef(null);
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

  const hideViewDialog = () => {
    setViewDialog(false);
  }
  const hideDelete = () => {
    setVisibleDelete(false);
  }

  const hideDeleteSelected = () => {
    setVisibleDeleteSelected(false);
  }

  const saveData = async (procedure: any) => {
    setStateLoading(true);
    await createProcedures(procedure, session?.accessToken);
    await getDataAll();
    setStateLoading(false);
    setVisibleCreate(false);
  }

  const editData = async (id: any, procedure: any) => {
    setStateLoading(true);
    await editProcedureById(id, procedure, session?.accessToken);
    await getDataAll();
    setStateLoading(false);
    setVisibleEdit(false);
  }

  const deleteData = async () => {
    setStateLoading(true);
    await deleteProcedureById(procedure.id, session?.accessToken);
    await getDataAll();
    setStateLoading(false);
    setVisibleDelete(false);
  }

  const deleteSelectedData = async () => {
    console.log(selectedItems);
    setStateLoading(true);
    console.log("entro a la opcion");
    await Promise.all(selectedItems.map(async (procedure: any) => {
      await await deleteProcedureById(procedure.id, session?.accessToken);
    }))

    await getDataAll();
    setSelectedItems([]);
    setStateLoading(false);
    setVisibleDeleteSelected(false);
  }

  const showCreate = () => {
    setProcedure(emptyProduct);
    setVisibleCreate(true);
  }

  const viewProcedure = (procedure: Procedure) => {
    setProcedure({ ...procedure });
    setViewDialog(true);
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
      <div className="space-x-4 ">
        <button className="px-5 py-1 font-semibold text-white bg-green-500 rounded-lg" onClick={showCreate} >
          Nuevo
        </button>
        <button className="px-3 py-1 font-semibold text-white bg-red-600 rounded-lg" onClick={showDeleteSelected} disabled={!selectedItems || !selectedItems.length} >
          Eliminar
        </button>
      </div>
    )
  }

  /**
   * Botones de Opciones de cada umo de los elementos de la tabla
   */
  const actionBody = (rowData: any) => {
    //<button className="px-2 py-1 text-white bg-blue-500 rounded-2xl" onClick={() => viewProcedure(rowData)} >
    return (
      <div className="justify-center text-sm align-middle space-x-2">
        <button className="px-2 py-1 text-white bg-blue-500 rounded-2xl" onClick={() => viewProcedure(rowData)} >
          Mostrar
        </button>
        <button className="px-2 py-1 text-white bg-green-500 rounded-2xl" onClick={() => showEdit(rowData)} >
          Editar
        </button>
        <button className="px-2 py-1 text-white bg-red-500 rounded-2xl" onClick={() => showDelete(rowData)} >
          Eliminar
        </button>

      </div>
    );
  }


  /**
   * Buscador
   */
  const header = (
    <div className="table-header">
      <h5 className="p-mx-0 p-my-1">Procedimientos</h5>
      <span className="p-input-icon-left">
        <i className="pi pi-search" />
        <InputText type="search" onInput={(e) => setGlobalFilter(e.currentTarget.value)} placeholder="Buscar..." />
      </span>
    </div>
  );
  /**
   * Botones de los dialogs
   */
  const viewDialogFooter = (
    <>
      <Button label="Cancel" icon="pi pi-times" className="p-button-text" onClick={hideViewDialog} />
    </>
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
                    rows={10}
                    rowsPerPageOptions={[5, 10, 25]}
                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                    currentPageReportTemplate="Mostrando del {first} al {last} de {totalRecords} registros"
                    emptyMessage="No hay registros"
                    globalFilter={globalFilter}
                    header={header}
                    responsiveLayout="scroll"
                    size="small"
                  >
                    <Column selectionMode="multiple" headerStyle={{ width: '3rem' }} exportable={false}></Column>
                    <Column field="code" header="Code" sortable style={{ minWidth: '12rem', maxWidth: '12rem', fontSize: '15px', margin: '1px', padding: '1px' }}></Column>
                    <Column field="name" header="Name" sortable style={{ minWidth: '16rem', maxWidth: '20rem', fontSize: '15px', margin: '1px', padding: '1px' }}></Column>
                    <Column body={(rowData) => actionBody(rowData)} exportable={false} style={{ minWidth: '16rem', margin: '1px', padding: '1px' }}></Column>
                  </DataTable>
                }
              </div>
              {
                /**
                 * Dialog Mostrar
                 */
              }
              <Dialog
                visible={viewDialog}
                style={{ width: '450px' }}
                header="Categoria"
                modal
                className="p-fluid"
                footer={viewDialogFooter}
                onHide={hideViewDialog}
              >
                <div className="mb-2 p-field">
                  <label htmlFor="name">Name</label>
                  <InputText
                    id="name"
                    value={procedure.name}
                    required
                    autoFocus
                    disabled
                  />
                </div>
                <div className="mb-2 p-field">
                  <label
                    htmlFor="code"
                  >
                    Codigo
                  </label>
                  <InputText
                    id="code"
                    value={procedure.code}
                    required
                    autoFocus
                    disabled
                  />
                </div>
                <div className="mb-2 p-field">
                  <label htmlFor="file_id">File ID</label>
                  <InputText
                    id="file_id"
                    value={procedure.file_id}
                    required
                    autoFocus
                    disabled
                  />
                </div>
              </Dialog>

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
              {
                //Eliminar solo 1 Item
              }
              <ModalDeleteProcedure
                procedure={procedure}
                deleteData={deleteData}
                visible={visibleDelete}
                close={hideDelete}
              />
              {
                // Eliminar Varios Items
              }
              <ModalDeleteProcedures
                selectedItems={selectedItems}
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
