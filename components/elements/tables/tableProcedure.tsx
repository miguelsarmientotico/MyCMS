import React, { useState, useRef } from 'react';
import { classNames } from 'primereact/utils';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { ProcedureControllers } from 'api/RelengAPI/PlanesControllers/ProcedureControllers';
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';
import { Toolbar } from 'primereact/toolbar';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import useSWR from 'swr';
import { genericFetcher } from 'api/RelengAPI/RelengAPI';
import type { Procedure } from 'types/ProcedureTypes';

import { DialogLoading } from 'components/elements/dialogs/DialogLoading';


const TableProcedure = () => {

  /**
   * Categoria Vacia
   */
  let emptyProduct: Procedure = {
    id: null,
    name: "",
    code: "",
    file_id: "",
    deleted_at: null,
    created_at: "",
    updated_at: "",
  };
  /**
   * method update Procedure
   */
  const handleChangeProcedure = (event: any, name: string) => {
    try {
      setProcedure({
        ...procedure,
        [name]: event.target.value
      })
    }
    catch (e) {
      console.log("no se encontro el tipoo de dato");
    }
  }
  /**
   * Estado de Carga
   */
  const [stateLoading, setStateLoading] = useState<boolean>(false);
  /**
   * Todos los Dialogs
   */
  const [viewDialog, setViewDialog] = useState(false);
  const [procedureDialog, setProcedureDialog] = useState(false);
  const [deleteProcedureDialog, setDeleteProcedureDialog] = useState(false);
  const [deleteCategoriesDialog, setDeleteCategoriesDialog] = useState(false);
  /**
   * Procedure
   */
  const [procedure, setProcedure] = useState<Procedure>(emptyProduct);
  /**
   * Validacion de los Datos
   */
  const validate = (): boolean => {
    //console.log("code", !procedure.code);
    //console.log("name", !procedure.name);
    return (!procedure.code || !procedure.name || !procedure.file_id);
  }

  /**
   * Categorias Seleccionadas
   */
  const [selectedCategories, setSelectedCategories] = useState<any>(null);

  /**
   * Envio de datos de Categorias
   */
  const [submitted, setSubmitted] = useState(false);
  const [globalFilter, setGlobalFilter] = useState<null | string>(null);
  const toast = useRef(null);
  const dt = useRef(null);


  /**
   * Data Table Procedure
   */
  const { data, error, mutate, isValidating } = useSWR(`${process.env.RELENG_API_HOST}procedures/getAll`, genericFetcher);




  //const formatCurrency = (value:any) => {
  // return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  //}

  /**
   * Ocultar los Dialog
   */
  const hideDialog = () => {
    setSubmitted(false);
    setProcedureDialog(false);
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

  /**
   * class de procedimientos
   */
  const procedureService = new ProcedureControllers()

  /**
   * Metodos de Categorias
   */
  const saveProcedure = async () => {
    console.log(validate());
    setSubmitted(true);
    if (!validate()) {
      console.log(procedure);
      setStateLoading(true);
      const response = procedure.id === null ? await procedureService.createProcedure(procedure) : await procedureService.updateProcedure(procedure);
      await mutate();
      setStateLoading(false);
      setProcedureDialog(false);
      console.log(response);
    }
    //guardar
    //toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Product Updated', life: 3000 });
  }
  const deleteProcedure = async () => {
    setSubmitted(true);
    console.log(procedure);
    setStateLoading(true);
    const response = await procedureService.deleteProcedure(procedure);
    await mutate();
    setStateLoading(false);
    setDeleteProcedureDialog(false);
    console.log(response)
    //guardar
    //toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Product Updated', life: 3000 });
  }
  const deleteSelectedCategories = async () => {
    console.log(selectedCategories);
    setStateLoading(true);
    console.log("entro a la opcion");
    Promise.all(selectedCategories.map(async (procedure: any) => {
      await procedureService.deleteProcedure(procedure);
    }))
    //for(let procedure of selectedCategories){
    //await procedure.deleteProcedure(procedure);
    //}
    await mutate();
    setStateLoading(false);
    setDeleteCategoriesDialog(false);
  }


  /**
   * Metodos de Vistas de Dialogs 
   */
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
    setProcedureDialog(true);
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

  /**
   * Botones del Header
   */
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

  const procedureDialogFooter = (
    <>
      <Button label="Cancel" icon="pi pi-times" className="p-button-text" onClick={hideDialog} />
      <Button label="Save" icon="pi pi-check" className="p-button-text" onClick={saveProcedure} />
    </>
  );

  const deleteProcedureDialogFooter = (
    <React.Fragment>
      <Button label="No" icon="pi pi-times" className="p-button-text" onClick={hideDeleteProcedureDialog} />
      <Button label="Yes" icon="pi pi-check" className="p-button-text" onClick={deleteProcedure} />
    </React.Fragment>
  );

  const deleteCategoriesDialogFooter = (
    <React.Fragment>
      <Button label="No" icon="pi pi-times" className="p-button-text" onClick={hideDeleteCategoriesDialog} />
      <Button label="Yes" icon="pi pi-check" className="p-button-text" onClick={deleteSelectedCategories} />
    </React.Fragment>
  );



  if (error) return <p>Fallo al cargar los datos</p>
  if (!data) return <p>Loading...</p>
  return (
    <>
      <DialogLoading
        dialogState={stateLoading}
      />
      <div className="w-full h-screen">
        <div className='p-5'>
          <div className="table-responsive-prime p-5 overflow-y-auto border-2 shadow-2xl rounded-xl">
            <div className="datatable-crud-demo">
              <Toast ref={toast} />

              <div className="card">
                <Toolbar className="p-mb-4" left={leftToolbarTemplate} right={rightToolbarTemplate}></Toolbar>

                <DataTable
                  ref={dt}
                  value={data.data!}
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
                  <Column field="id" header="Id" sortable style={{ minWidth: '3rem', fontSize: '15px', margin: '1px', padding: '1px' }}></Column>
                  <Column field="code" header="Code" sortable style={{ minWidth: '12rem', maxWidth: '12rem', fontSize: '15px', margin: '1px', padding: '1px' }}></Column>
                  <Column field="name" header="Name" sortable style={{ minWidth: '16rem', maxWidth: '20rem', fontSize: '15px', margin: '1px', padding: '1px' }}></Column>
                  <Column field="file_id" header="File" sortable style={{ minWidth: '8rem', maxWidth: '10rem', fontSize: '15px', margin: '1px', padding: '1px' }}></Column>
                  <Column field="created_at" header="Creado" sortable style={{ minWidth: '8rem', fontSize: '15px', margin: '1px', padding: '1px' }} body={(rowData) => { return rowData.updated_at.substring(0, 10) }}></Column>
                  <Column field="updated_at" header="Actualizacion" sortable style={{ minWidth: '8rem', fontSize: '15px', margin: '1px', padding: '1px' }} body={(rowData) => { return rowData.created_at.substring(0, 10) }}></Column>
                  <Column body={(rowData) => actionBody(rowData)} exportable={false} style={{ minWidth: '16rem', margin: '1px', padding: '1px' }}></Column>
                </DataTable>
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
              <Dialog
                visible={procedureDialog}
                style={{ width: '450px' }}
                header="Nueva Categoria"
                modal
                className="p-fluid"
                footer={procedureDialogFooter}
                onHide={hideDialog}
                baseZIndex={10}
              >
                <div className="p-field">
                  <label htmlFor="name">Name</label>
                  <InputText
                    id="name"
                    value={procedure.name}
                    onChange={(e) => handleChangeProcedure(e, 'name')}
                    required
                    autoFocus
                    className={classNames({ 'p-invalid': submitted && !procedure.name })}
                  />
                  {submitted && !procedure.name && <small className="p-error">El nombre es requerido.</small>}
                </div>
                <div className="p-field">
                  <label htmlFor="code">Codigo</label>
                  <InputText
                    id="code"
                    value={procedure.code}
                    onChange={(e) => handleChangeProcedure(e, 'code')}
                    required
                    autoFocus
                    className={classNames({ 'p-invalid': submitted && !procedure.code })}
                  />
                  {submitted && !procedure.code && <small className="p-error">El codigo es requerido.</small>}
                </div>
                <div className="p-field">
                  <label htmlFor="fileid">File ID</label>
                  <InputText
                    id="fileid"
                    value={procedure.file_id}
                    onChange={(e) => handleChangeProcedure(e, 'file_id')}
                    required
                    autoFocus
                    type="number"
                    className={classNames({ 'p-invalid': submitted && !procedure.file_id })}
                  />
                  {submitted && !procedure.file_id && <small className="p-error">El FileID es requerido.</small>}
                </div>
              </Dialog>
              {
                /**
                 * Dialog eliminar una Categoria
                 */
              }
              <Dialog
                visible={deleteProcedureDialog}
                style={{ width: '450px' }}
                header="Confirm"
                modal
                footer={deleteProcedureDialogFooter}
                onHide={hideDeleteProcedureDialog}
                baseZIndex={10}
              >
                <div className="confirmation-content">
                  <i className="pi pi-exclamation-triangle p-mr-3" style={{ fontSize: '2rem' }} />
                  {procedure && <span>Are you sure you want to delete <b>{procedure.name}</b>?</span>}
                </div>
              </Dialog>
              {
                /**
                 * Dialog eliminar Categorias Seleccionadas
                 */
              }
              <Dialog
                visible={selectedCategories && deleteCategoriesDialog}
                style={{ width: '450px' }}
                header="Confirm"
                modal
                footer={deleteCategoriesDialogFooter}
                onHide={hideDeleteCategoriesDialog}
                baseZIndex={10}
              >
                <div className="confirmation-content">
                  <i className="pi pi-exclamation-triangle p-mr-3" style={{ fontSize: '2rem' }} />
                  {procedure && <span>Are you sure you want to delete the selected products?</span>}
                </div>
              </Dialog>

            </div>
          </div>
        </div>

      </div>
    </>
  );
}

export default TableProcedure;
