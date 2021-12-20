import React, { useState, useRef } from 'react';
import { classNames } from 'primereact/utils';
import React, { useState, useEffect, useRef } from 'react';
//import { classNames } from 'primereact/utils';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { CategoryControllers } from 'api/RelengAPI/PlanesControllers/CategoryControllers';
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';
import { Toolbar } from 'primereact/toolbar';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import useSWR from 'swr';
import {genericFetcher} from 'api/RelengAPI/RelengAPI';
import type {Category} from 'types/fileManager';

import {DialogLoading} from 'components/elements/dialogs/DialogLoading';


const TableCategory = () => {

  /**
   * Categoria Vacia
   */
  let emptyProduct:Category = {
    id: null,
    name: "",
    code: "",
    created_at: "",
    updated_at: "",
  };
  /**
   * method update Category
   */
  const handleChangeCategory = (event:any, name:string) => {
    try{
      setCategory({
        ...category,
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
  const [categoryDialog, setCategoryDialog] = useState(false);
  const [deleteCategoryDialog, setDeleteCategoryDialog] = useState(false);
  const [deleteCategoriesDialog, setDeleteCategoriesDialog] = useState(false);
  /**
   * Category
   */
  const [category, setCategory] = useState<Category>(emptyProduct);
  /**
   * Validacion de los Datos
   */
  const validate = ():boolean => {
    //console.log("code", !category.code);
    //console.log("name", !category.name);
    return (!category.code || !category.name);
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
   * Data Table Category
   */
  const {data, error, mutate, isValidating} = useSWR(`${process.env.RELENG_API_HOST}category/getAll`,genericFetcher);




  //const formatCurrency = (value:any) => {
   // return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  //}

  /**
   * Ocultar los Dialog
   */
  const hideDialog = () => {
    setSubmitted(false);
    setCategoryDialog(false);
  }

  const hideViewDialog = () => {
    setSubmitted(false);
    setViewDialog(false);
  }

  const hideDeleteCategoryDialog = () => {
    setDeleteCategoryDialog(false);
  }

  const hideDeleteCategoriesDialog = () => {
    setDeleteCategoriesDialog(false);
  }

  /**
   * class de procedimientos
   */
  const procedure = new CategoryControllers()

  /**
   * Metodos de Categorias
   */
  const saveCategory = async() => {
    console.log(validate());
    setSubmitted(true);
    if (!validate()){
      console.log(category);
      setStateLoading(true);
      const response = category.id===null?await procedure.createCategory(category): await procedure.updateCategory(category);
      await mutate();
      setStateLoading(false);
      setCategoryDialog(false);
      console.log(response);
    }
    //guardar
    //toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Product Updated', life: 3000 });
  }
  const deleteCategory = async() => {
    setSubmitted(true);
    console.log(category);
    setStateLoading(true);
    const response = await procedure.deleteCategory(category);
    await mutate();
    setStateLoading(false);
    setDeleteCategoryDialog(false);
    console.log(response)
    //guardar
    //toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Product Updated', life: 3000 });
  }
  const deleteSelectedCategories = async() => {
    console.log(selectedCategories);
    setStateLoading(true);
    console.log("entro a la opcion");
    Promise.all(selectedCategories.map(async(category:any)=>{
      await procedure.deleteCategory(category);
    }))
    //for(let category of selectedCategories){
    //await procedure.deleteCategory(category);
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
    setCategory(emptyProduct);
    setCategoryDialog(true);
  }

  const viewCategory = (category:Category) => {
    setSubmitted(false);
    setCategory({...category});
    setViewDialog(true);
  }
  const viewEditCategory = (category:Category) => {
    setSubmitted(false);
    setCategory({...category});
    setCategoryDialog(true);
  }
  const viewDeleteCategory = (category:Category) => {
    setSubmitted(false);
    setCategory({...category});
    setDeleteCategoryDialog(true);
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
    //<button className="px-2 py-1 text-white bg-blue-500 rounded-2xl" onClick={() => viewCategory(rowData)} >
    return (
      <div className="justify-center text-sm align-middle space-x-2">
        <button className="px-2 py-1 text-white bg-blue-500 rounded-2xl" onClick={() => viewCategory(rowData)} >
          Mostrar
        </button>
        <button className="px-2 py-1 text-white bg-green-500 rounded-2xl" onClick={() => viewEditCategory(rowData)} >
          Editar
        </button>
        <button className="px-2 py-1 text-white bg-red-500 rounded-2xl" onClick={() => viewDeleteCategory(rowData)} >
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

  const categoryDialogFooter = (
    <>
      <Button label="Cancel" icon="pi pi-times" className="p-button-text" onClick={hideDialog} />
      <Button label="Save" icon="pi pi-check" className="p-button-text" onClick={saveCategory} />
    </>
  );

  const deleteCategoryDialogFooter = (
    <React.Fragment>
      <Button label="No" icon="pi pi-times" className="p-button-text" onClick={hideDeleteCategoryDialog} />
      <Button label="Yes" icon="pi pi-check" className="p-button-text" onClick={deleteCategory} />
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
                  <Column field="code" header="Code" sortable style={{ minWidth: '12rem', maxWidth: '12rem', fontSize: '15px' , margin: '1px', padding: '1px'}}></Column>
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
                    value={category.code} 
                    required 
                    autoFocus 
                    className={classNames({ 'p-invalid': submitted && !category.name })} 
                    disabled
                  />
                  {submitted && !category.code && <small className="p-error">Name is required.</small>}
                </div>
                <div className="p-field">
                  <label 
                    htmlFor="description"
                  >
                    Name
                  </label>
                  <InputTextarea 
                    id="description" 
                    value={category.name} 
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
                visible={categoryDialog} 
                style={{ width: '450px' }} 
                header="Nueva Categoria" 
                modal 
                className="p-fluid" 
                footer={categoryDialogFooter} 
                onHide={hideDialog}
                baseZIndex={10}
              >
                <div className="p-field">
                  <label htmlFor="name">Name</label>
                  <InputText 
                    id="name" 
                    value={category.code} 
                    onChange={(e) => handleChangeCategory(e, 'code')} 
                    required 
                    autoFocus 
                    className={classNames({ 'p-invalid': submitted && !category.name })} 
                  />
                  {submitted && !category.code && <small className="p-error">El codigo es requerido.</small>}
                </div>
                <div className="p-field">
                  <label 
                    htmlFor="description"
                  >
                    Name
                  </label>
                  <InputTextarea 
                    id="description" 
                    value={category.name} 
                    onChange={(e) => handleChangeCategory(e, 'name')} 
                    required 
                    rows={3} 
                    cols={20} 
                  />
                  {submitted && !category.name && <small className="p-error">El nombre es requerido..</small>}
                </div>

              </Dialog>
              {
                /**
                 * Dialog eliminar una Categoria
                 */
              }
              <Dialog 
                visible={deleteCategoryDialog} 
                style={{ width: '450px' }} 
                header="Confirm" 
                modal 
                footer={deleteCategoryDialogFooter} 
                onHide={hideDeleteCategoryDialog}
                baseZIndex={10}
              >
                <div className="confirmation-content">
                  <i className="pi pi-exclamation-triangle p-mr-3" style={{ fontSize: '2rem'}} />
                  {category && <span>Are you sure you want to delete <b>{category.name}</b>?</span>}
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
                  {category && <span>Are you sure you want to delete the selected products?</span>}
                </div>
              </Dialog>

            </div>
<<<<<<< HEAD
=======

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
                  value={category.code} 
                  onChange={(e) => handleChangeCategory(e, 'code')} 
                  required 
                  autoFocus 
                  //className={classNames({ 'p-invalid': submitted && !category.name })} 
                  disabled
                />
                {submitted && !category.name && <small className="p-error">Name is required.</small>}
              </div>
              <div className="p-field">
                <label 
                  htmlFor="description"
                >
                  Name
                </label>
                <InputTextarea 
                  id="description" 
                  value={category.name} 
                  onChange={(e) => handleChangeCategory(e, 'name')} 
                  required 
                  rows={3} 
                  cols={20} 
                  disabled
                />
              </div>

            </Dialog>
            <Dialog 
              visible={productDialog} 
              style={{ width: '450px' }} 
              header="Nueva Categoria" 
              modal 
              className="p-fluid" 
              footer={productDialogFooter} 
              onHide={hideDialog}
            >
              <div className="p-field">
                <label htmlFor="name">Name</label>
                <InputText 
                  id="name" 
                  value={category.code} 
                  onChange={(e) => handleChangeCategory(e, 'code')} 
                  required 
                  autoFocus 
                  //className={classNames({ 'p-invalid': submitted && !category.name })} 
                />
                {submitted && !category.name && <small className="p-error">Name is required.</small>}
              </div>
              <div className="p-field">
                <label 
                  htmlFor="description"
                >
                  Name
                </label>
                <InputTextarea 
                  id="description" 
                  value={category.name} 
                  onChange={(e) => handleChangeCategory(e, 'name')} 
                  required 
                  rows={3} 
                  cols={20} 
                />
              </div>

            </Dialog>

            <Dialog visible={deleteProductDialog} style={{ width: '450px' }} header="Confirm" modal footer={deleteProductDialogFooter} onHide={hideDeleteProductDialog}>
              <div className="confirmation-content">
                <i className="pi pi-exclamation-triangle p-mr-3" style={{ fontSize: '2rem'}} />
                {category && <span>Are you sure you want to delete <b>{category.name}</b>?</span>}
              </div>
            </Dialog>

            <Dialog visible={deleteProductsDialog} style={{ width: '450px' }} header="Confirm" modal footer={deleteProductsDialogFooter} onHide={hideDeleteProductsDialog}>
              <div className="confirmation-content">
                <i className="pi pi-exclamation-triangle p-mr-3" style={{ fontSize: '2rem'}} />
                {category && <span>Are you sure you want to delete the selected products?</span>}
              </div>
            </Dialog>
>>>>>>> development
          </div>
        </div>
      </>
    );
}

export default TableCategory;
