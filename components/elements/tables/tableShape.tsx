import React, { useState, useRef } from 'react';
import { classNames } from 'primereact/utils';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { ShapeControllers } from 'api/RelengAPI/PlanesControllers/ShapeControllers';
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';
import { Toolbar } from 'primereact/toolbar';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import useSWR from 'swr';
import {genericFetcher} from 'api/RelengAPI/RelengAPI';
import type {Shape} from 'types/ProcedureTypes';

import {DialogLoading} from 'components/elements/dialogs/DialogLoading';


const TableShape = () => {

  /**
   * Categoria Vacia
   */
  let emptyProduct:Shape = {
    id: null,
    item_shape: null,
    name: null,
    instrument_shape: null,
    tag: null,
    description: null,
    cause_shape: null,
    solution_shape: null,
    types_shape: null,
    information_shape: null,
    coordinates_shape: null,
    type_shape: null,
    color_shape: null,
    state_shape: null,
    category_id: null,
    deleted_at: null,
    created_at: "",
    updated_at: "",
  };
  /**
   * method update Shape
   */
  const handleChangeShape = (event:any, name:string) => {
    try{
      setShape({
        ...shape,
        [name]: event.target.value
      })
    }
    catch (e){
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
  const [shapeDialog, setShapeDialog] = useState(false);
  const [deleteShapeDialog, setDeleteShapeDialog] = useState(false);
  const [deleteCategoriesDialog, setDeleteCategoriesDialog] = useState(false);
  /**
   * Shape
   */
  const [shape, setShape] = useState<Shape>(emptyProduct);
  /**
   * Validacion de los Datos
   */
  const validate = ():boolean => {
    //console.log("code", !shape.code);
    //console.log("name", !shape.name);
    return (!shape.id || !shape.name);
  }

  /**
   * Categorias Seleccionadas
   */
  const [selectedCategories, setSelectedCategories] = useState<any>(null);

  /**
   * Envio de datos de Categorias
   */
  const [submitted, setSubmitted] = useState(false);
  const [globalFilter, setGlobalFilter] = useState<null|string>(null);
  const toast = useRef(null);
  const dt = useRef(null);


  /**
   * Data Table Shape
   */
  const {data, error, mutate, isValidating} = useSWR(`${process.env.RELENG_API_HOST}shapes/getAll`,genericFetcher);




  //const formatCurrency = (value:any) => {
   // return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  //}

  /**
   * Ocultar los Dialog
   */
  const hideDialog = () => {
    setSubmitted(false);
    setShapeDialog(false);
  }

  const hideViewDialog = () => {
    setSubmitted(false);
    setViewDialog(false);
  }

  const hideDeleteShapeDialog = () => {
    setDeleteShapeDialog(false);
  }

  const hideDeleteCategoriesDialog = () => {
    setDeleteCategoriesDialog(false);
  }

  /**
   * class de procedimientos
   */
  const procedure = new ShapeControllers()

  /**
   * Metodos de Categorias
   */
  const saveShape = async() => {
    console.log(validate());
    setSubmitted(true);
    if (!validate()){
      console.log(shape);
      setStateLoading(true);
      const response = shape.id===null?await procedure.createShape(shape): await procedure.updateShape(shape);
      await mutate();
      setStateLoading(false);
      setShapeDialog(false);
      console.log(response);
    }
    //guardar
    //toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Product Updated', life: 3000 });
  }
  const deleteShape = async() => {
    setSubmitted(true);
    console.log(shape);
    setStateLoading(true);
    const response = await procedure.deleteShape(shape);
    await mutate();
    setStateLoading(false);
    setDeleteShapeDialog(false);
    console.log(response)
    //guardar
    //toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Product Updated', life: 3000 });
  }
  const deleteSelectedCategories = async() => {
    console.log(selectedCategories);
    setStateLoading(true);
    console.log("entro a la opcion");
    Promise.all(selectedCategories.map(async(shape:any)=>{
      await procedure.deleteShape(shape);
    }))
    //for(let shape of selectedCategories){
    //await procedure.deleteShape(shape);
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
    setShape(emptyProduct);
    setShapeDialog(true);
  }

  const viewShape = (shape:Shape) => {
    setSubmitted(false);
    setShape({...shape});
    setViewDialog(true);
  }
  const viewEditShape = (shape:Shape) => {
    setSubmitted(false);
    setShape({...shape});
    setShapeDialog(true);
  }
  const viewDeleteShape = (shape:Shape) => {
    setSubmitted(false);
    setShape({...shape});
    setDeleteShapeDialog(true);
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
    //<button className="px-2 py-1 text-white bg-blue-500 rounded-2xl" onClick={() => viewShape(rowData)} >
    return (
      <div className="justify-center text-sm align-middle space-x-2">
        <button className="px-2 py-1 text-white bg-blue-500 rounded-2xl" onClick={() => viewShape(rowData)} >
          Mostrar
        </button>
        <button className="px-2 py-1 text-white bg-green-500 rounded-2xl" onClick={() => viewEditShape(rowData)} >
          Editar
        </button>
        <button className="px-2 py-1 text-white bg-red-500 rounded-2xl" onClick={() => viewDeleteShape(rowData)} >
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

  const shapeDialogFooter = (
    <>
      <Button label="Cancel" icon="pi pi-times" className="p-button-text" onClick={hideDialog} />
      <Button label="Save" icon="pi pi-check" className="p-button-text" onClick={saveShape} />
    </>
  );

  const deleteShapeDialogFooter = (
    <React.Fragment>
      <Button label="No" icon="pi pi-times" className="p-button-text" onClick={hideDeleteShapeDialog} />
      <Button label="Yes" icon="pi pi-check" className="p-button-text" onClick={deleteShape} />
    </React.Fragment>
  );

  const deleteCategoriesDialogFooter = (
    <React.Fragment>
      <Button label="No" icon="pi pi-times" className="p-button-text" onClick={hideDeleteCategoriesDialog} />
      <Button label="Yes" icon="pi pi-check" className="p-button-text" onClick={deleteSelectedCategories} />
    </React.Fragment>
  );



  if(error) return <p>Fallo al cargar los datos</p>
    if(!data) return <p>Loading...</p>
    return (
      <>
        <DialogLoading
          dialogState={stateLoading}
        />
        <div className="w-full h-screen p-12">
          <div className="h-full p-8 overflow-y-auto border-2 shadow-2xl rounded-xl">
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
                  <Column field="id" header="Id" sortable style={{ minWidth: '3rem', fontSize: '15px', margin: '1px', padding: '1px'}}></Column>
                  <Column field="item_shape" header="Item Shape" sortable style={{ minWidth: '12rem', maxWidth: '12rem', fontSize: '15px' , margin: '1px', padding: '1px'}}></Column>
                  <Column field="name" header="Name" sortable style={{ minWidth: '16rem', maxWidth: '20rem', fontSize: '15px' , margin: '1px', padding: '1px'}}></Column>
                  <Column field="created_at" header="Creado" sortable style={{ minWidth: '8rem', fontSize: '15px', margin: '1px', padding: '1px' }} body={(rowData)=>{return rowData.updated_at.substring(0,10)}}></Column>
                  <Column field="updated_at" header="Actualizacion" sortable style={{ minWidth: '8rem', fontSize: '15px' , margin: '1px', padding: '1px'}} body={(rowData)=>{return rowData.created_at.substring(0,10)}}></Column>
                  <Column body={(rowData)=>actionBody(rowData)} exportable={false} style={{ minWidth: '8rem', margin: '1px', padding: '1px' }}></Column>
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
                <div className="p-field">
                  <label htmlFor="name">Name</label>
                  <InputText 
                    id="name" 
                    value={shape.created_at} 
                    required 
                    autoFocus 
                    className={classNames({ 'p-invalid': submitted && !shape.name })} 
                    disabled
                  />
                  {submitted && !shape.created_at && <small className="p-error">Name is required.</small>}
                </div>
                <div className="p-field">
                  <label 
                    htmlFor="description"
                  >
                    Name
                  </label>
                  <InputTextarea 
                    id="description" 
                    value={shape.created_at} 
                    required 
                    rows={3} 
                    cols={20} 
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
                visible={shapeDialog} 
                style={{ width: '450px' }} 
                header="Nueva Categoria" 
                modal 
                className="p-fluid" 
                footer={shapeDialogFooter} 
                onHide={hideDialog}
                baseZIndex={10}
              >
                <div className="p-field">
                  <label htmlFor="name">Name</label>
                  <InputText 
                    id="name" 
                    value={shape.created_at} 
                    onChange={(e) => handleChangeShape(e, 'code')} 
                    required 
                    autoFocus 
                    className={classNames({ 'p-invalid': submitted && !shape.name })} 
                  />
                  {submitted && !shape.created_at && <small className="p-error">El codigo es requerido.</small>}
                </div>
                <div className="p-field">
                  <label 
                    htmlFor="description"
                  >
                    Name
                  </label>
                  <InputTextarea 
                    id="description" 
                    value={shape.created_at} 
                    onChange={(e) => handleChangeShape(e, 'name')} 
                    required 
                    rows={3} 
                    cols={20} 
                  />
                  {submitted && !shape.name && <small className="p-error">El nombre es requerido..</small>}
                </div>

              </Dialog>
              {
                /**
                 * Dialog eliminar una Categoria
                 */
              }
              <Dialog 
                visible={deleteShapeDialog} 
                style={{ width: '450px' }} 
                header="Confirm" 
                modal 
                footer={deleteShapeDialogFooter} 
                onHide={hideDeleteShapeDialog}
                baseZIndex={10}
              >
                <div className="confirmation-content">
                  <i className="pi pi-exclamation-triangle p-mr-3" style={{ fontSize: '2rem'}} />
                  {shape && <span>Are you sure you want to delete <b>{shape.name}</b>?</span>}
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
                  <i className="pi pi-exclamation-triangle p-mr-3" style={{ fontSize: '2rem'}} />
                  {shape && <span>Are you sure you want to delete the selected products?</span>}
                </div>
              </Dialog>

            </div>
          </div>
        </div>
      </>
    );
}

export default TableShape;
