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
  /**
   * Categoria Vacia
   */
  let emptyProduct: Procedure = {
    id: null,
    name: "",
    code: "",
    file_id: "",
  };
  /**
   * method update Procedure
   */

  /**
   * Estado de Carga
   */
  const [stateLoading, setStateLoading] = useState<boolean>(false);
  /**
   * Todos los Dialogs
   */
  const [viewDialog, setViewDialog] = useState(false);
  const [procedureDialog, setProcedureDialog] = useState(false);
  const [procedureEditDialog, setProcedureEditDialog] = useState(false);
  const [deleteProcedureDialog, setDeleteProcedureDialog] = useState(false);
  const [deleteCategoriesDialog, setDeleteCategoriesDialog] = useState(false);
  const [proceduresData, setProceduresData] = useState(procedures);
  const session = useGetCustomSession();

  useEffect(() => {
    setProceduresData(procedures);
  }, [procedures])

  const getProceduresData = async () => {
    const file_id = router.query.file;
    console.log("Hola",file_id);
    const res = await getProceduresByFile(file_id, session?.accessToken);
    const data = await res.data;
    setProceduresData(data.data);
  }
  /**
   * Procedure
   */
  const [procedure, setProcedure] = useState<Procedure>(emptyProduct);
  
  /**
   * Categorias Seleccionadas
   */
  const [selectedCategories, setSelectedCategories] = useState<any>([]);

  /**
   * Envio de datos de Categorias
   */
  const [submitted, setSubmitted] = useState(false);
  const [globalFilter, setGlobalFilter] = useState<null | string>(null);
  const toast = useRef(null);
  const dt = useRef(null);

  const hideDialog = () => {
    setSubmitted(false);
    setProcedureDialog(false);
  }
  const hideEditDialog = () => {
    setSubmitted(false);
    setProcedureEditDialog(false);
  }

  const hideViewDialog = () => {
    setSubmitted(false);
    setViewDialog(false);
  }

  const hideDeleteProcedureDialog = () => {
    setDeleteProcedureDialog(false);
  }

  const hideDeleteCategoriesDialog = () => {
    setDeleteCategoriesDialog(false);
  }

  const createProcedure = async (procedure: any) => {
    setSubmitted(true);
    setStateLoading(true);
    await createProcedures(procedure, session?.accessToken);
    await getProceduresData();
    setStateLoading(false);
    setProcedureDialog(false);
  }

  const editProcedure = async (id: any, procedure: any) => {
    setSubmitted(true);
    setStateLoading(true);
    await editProcedureById(id, procedure, session?.accessToken);
    await getProceduresData();
    setStateLoading(false);
    setProcedureEditDialog(false);
  }

  const deleteProcedure = async () => {
    setSubmitted(true);
    setStateLoading(true);
    await deleteProcedureById(procedure.id, session?.accessToken);
    await getProceduresData();
    setStateLoading(false);
    setDeleteProcedureDialog(false);

  }
  const deleteSelectedCategories = async () => {
    console.log(selectedCategories);
    setStateLoading(true);
    console.log("entro a la opcion");
    await Promise.all(selectedCategories.map(async (procedure: any) => {
      await await deleteProcedureById(procedure.id, session?.accessToken);
    }))

    await getProceduresData();
    setSelectedCategories([]);
    setStateLoading(false);
    setDeleteCategoriesDialog(false);
  }

  const openNew = () => {
    setSubmitted(false);
    setProcedure(emptyProduct);
    setProcedureDialog(true);
  }

  const viewProcedure = (procedure: Procedure) => {
    setSubmitted(false);
    setProcedure({ ...procedure });
    setViewDialog(true);
  }
  const viewEditProcedure = (procedure: Procedure) => {
    setSubmitted(false);
    setProcedure({ ...procedure });
    setProcedureEditDialog(true);
  }
  const viewDeleteProcedure = (procedure: Procedure) => {
    setSubmitted(false);
    setProcedure({ ...procedure });
    setDeleteProcedureDialog(true);
  }
  const viewDeleteSelectedCategories = () => {
    setSubmitted(false);
    setDeleteCategoriesDialog(true);
  }


  const leftToolbarTemplate = () => {
    return (
      <div className="space-x-4 ">
        <button className="px-5 py-1 font-semibold text-white bg-green-500 rounded-lg" onClick={openNew} >
          Nuevo
        </button>
        <button className="px-3 py-1 font-semibold text-white bg-red-600 rounded-lg" onClick={viewDeleteSelectedCategories} disabled={!selectedCategories || !selectedCategories.length} >
          Eliminar
        </button>
      </div>
    )
  }

  const rightToolbarTemplate = () => {
    return (
      <React.Fragment>
        {
        }
      </React.Fragment>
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
        <button className="px-2 py-1 text-white bg-green-500 rounded-2xl" onClick={() => viewEditProcedure(rowData)} >
          Editar
        </button>
        <button className="px-2 py-1 text-white bg-red-500 rounded-2xl" onClick={() => viewDeleteProcedure(rowData)} >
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
      <h5 className="p-mx-0 p-my-1">Categorias</h5>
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





  if (!proceduresData) return <p>Loading...</p>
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
                {proceduresData &&
                  <DataTable
                    ref={dt}
                    value={proceduresData}
                    selection={selectedCategories}
                    onSelectionChange={(e) => setSelectedCategories(e.value)}
                    dataKey="id"
                    paginator
                    rows={10}
                    rowsPerPageOptions={[5, 10, 25]}
                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                    currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products"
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
                    className={classNames({ 'p-invalid': submitted && !procedure.name })}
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
                    className={classNames({ 'p-invalid': submitted && !procedure.file_id })}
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
                    className={classNames({ 'p-invalid': submitted && !procedure.file_id })}
                    disabled
                  />
                </div>
              </Dialog>
              {
                /**
                 * Dialog Nuevo y Editar
                 */
              }
              <ModalCreateProcedure
                visible={procedureDialog}
                createProcedure={createProcedure}
                close={hideDialog}
              />
              <ModalEditProcedure
                procedure={procedure}
                visible={procedureEditDialog}
                editProcedure={editProcedure}
                close={hideEditDialog}
              />


              <ModalDeleteProcedure
                procedure={procedure}
                deleteProcedure={deleteProcedure}
                deleteProcedureDialog={deleteProcedureDialog}
                hideDeleteProcedureDialog={hideDeleteProcedureDialog}
              />
              {
                /**
                 * Dialog ELIMINAR VARIO ITEMS
                 */
              }

              <ModalDeleteProcedures
                selectedCategories={selectedCategories}
                deleteCategoriesDialog={deleteCategoriesDialog}
                hideDeleteCategoriesDialog={hideDeleteCategoriesDialog}
                deleteSelectedCategories={deleteSelectedCategories}
              />



            </div>
          </div>
        </div>

      </div>
    </>
  );
}

export default TableProcedure;
