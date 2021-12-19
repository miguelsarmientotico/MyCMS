import React, { useState, useEffect, useRef } from 'react';
//import { classNames } from 'primereact/utils';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { ProcedureService } from 'api/RelengAPI/RelengAPI';
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';
import { Rating } from 'primereact/rating';
import { Toolbar } from 'primereact/toolbar';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import useSWR from 'swr';
import {GetToken} from 'api/RelengAPI/RelengAPI';
import AddCategory from 'components/elements/forms/addCategory';
async function fetcher(url:string):Promise<any>{
  const token = await GetToken();
  const settings = {
    method: "GET",
    headers: {
      Authorization: "Bearer "+token,
    },
  };
  try{
    const levelsData = await fetch(url, settings);
    const respuesta= await levelsData.json();
    const response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data,
    }
    console.log(response);
    return response;
  }
  catch(error){
    console.log(error);
    return {
      status: "errorr",
      message: "error",
      data: [],
    };
  }
}

interface Category {
  id:number;
  name: string;
  code: string;
  created_at: string;
  updated_at: string;
}



const DataTableCrudDemo = () => {

  let emptyProduct:Category = {
    id: 1,
    name: "",
    code: "",
    created_at: "",
    updated_at: "",
  };

  const handleChangeCategory = (event:any, name:string) => {
    try{
      setCategory({
        ...category,
        [name]: event.target.value
      })
      //category[`${name}`] = event.target.value;
    }
    catch (e){
      console.log("no se encontro el tipoo de dato");
    }
  }

  const [products, setProducts] = useState([emptyProduct]);
  const [productDialog, setProductDialog] = useState(false);
  const [viewDialog, setViewDialog] = useState(false);
  const [deleteProductDialog, setDeleteProductDialog] = useState(false);
  const [deleteProductsDialog, setDeleteProductsDialog] = useState(false);
  const [category, setCategory] = useState<Category>(emptyProduct);
  const [selectedProducts, setSelectedProducts] = useState<any>(null);
  const [submitted, setSubmitted] = useState(false);
  const [globalFilter, setGlobalFilter] = useState<null|string>(null);
  const toast = useRef(null);
  const dt = useRef(null);
  //const productService = new ProcedureService();
  const {data, error, mutate, isValidating} = useSWR(`${process.env.RELENG_API_HOST}category/getAll`,fetcher);



  const formatCurrency = (value:any) => {
    return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  }

  const openNew = () => {
    setCategory(emptyProduct);
    setSubmitted(false);
    setProductDialog(true);
  }

  const hideDialog = () => {
    setSubmitted(false);
    setProductDialog(false);
  }

  const hideViewDialog = () => {
    setSubmitted(false);
    setViewDialog(false);
  }

  const hideDeleteProductDialog = () => {
    setDeleteProductDialog(false);
  }

  const hideDeleteProductsDialog = () => {
    setDeleteProductsDialog(false);
  }

  const saveProduct = () => {
    setSubmitted(true);
    //guardar
    //toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Product Updated', life: 3000 });
  }


  /*
   *vistas 
   */

  const viewCategory = (category:Category) => {
    console.log(category);
    setCategory({...category});
    setViewDialog(true);
  }
  const editCategory = (category:Category) => {
    setCategory({...category});
    setProductDialog(true);
  }
  const deleteCategory = (category:Category) => {
    setCategory({...category});
    setDeleteProductDialog(true);
  }
  const deleteSelectedCategories = () => {
    setDeleteProductsDialog(true);
    //eliminar varias categorias
    //let _products = products.filter(val => !selectedProducts.includes(val));
    //setProducts(_products);
    //setDeleteProductsDialog(true);
    //setSelectedProducts(null);
    //toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Products Deleted', life: 3000 });
  }


/*
  const confirmDeleteSelected = () => {
    setDeleteProductsDialog(true);
  }

  const confirmDeleteProduct = (category) => {
    setProduct(category);
    setDeleteProductDialog(true);
  }

  const deleteProduct = () => {
    let _products = products.filter(val => val.id !== category.id);
    setProducts(_products);
    setDeleteProductDialog(false);
    setProduct(emptyProduct);
    toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Product Deleted', life: 3000 });
  }

  const findIndexById = (id) => {
    let index = -1;
    for (let i = 0; i < products.length; i++) {
      if (products[i].id === id) {
        index = i;
        break;
      }
    }

    return index;
  }

  const createId = () => {
    let id = '';
    let chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    for (let i = 0; i < 5; i++) {
      id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return id;
  }
 */

  //const importCSV = (e) => {
    //const file = e.files[0];
    //const reader = new FileReader();
    //reader.onload = (e) => {
      //const csv = e.target.result;
      //const data = csv.split('\n');
//
      //// Prepare DataTable
      //const cols = data[0].replace(/['"]+/g, '').split(',');
      //data.shift();
//
      //const importedData = data.map(d => {
        //d = d.split(',');
        //const processedData = cols.reduce((obj, c, i) => {
          //c = c === 'Status' ? 'inventoryStatus' : (c === 'Reviews' ? 'rating' : c.toLowerCase());
          //obj[c] = d[i].replace(/['"]+/g, '');
          //(c === 'price' || c === 'rating') && (obj[c] = parseFloat(obj[c]));
          //return obj;
        //}, {});

        //processedData['id'] = createId();
        //return processedData;
      //});
////
      //const _products = [...products, ...importedData];
//
      //setProducts(_products);
    //};

    //reader.readAsText(file, 'UTF-8');
  //}
//
  //const exportCSV = () => {
    //dt.current.exportCSV();
  //}


  /*
  const deleteSelectedProducts = () => {
    let _products = products.filter(val => !selectedProducts.includes(val));
    setProducts(_products);
    setDeleteProductsDialog(false);
    setSelectedProducts(null);
    toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Products Deleted', life: 3000 });
  }


  const onInputChange = (e, name) => {
    const val:any = (e.target && e.target.value) || '';
    let _category:Category = {...category};
    _category[`${name}`] = val;

    setCategory(_category);
  }

   */

  const leftToolbarTemplate = () => {
    return (
        <div className="space-x-4 ">
          <button className="px-5 py-1 font-semibold text-white bg-green-500 rounded-lg" onClick={openNew} >
            Nuevo
          </button>
          <button className="px-3 py-1 font-semibold text-white bg-red-600 rounded-lg" onClick={deleteSelectedCategories} disabled={!selectedProducts || !selectedProducts.length} >
            Eliminar
          </button>
        </div>
    )
  }

  const rightToolbarTemplate = () => {
    return (
      <React.Fragment>
        {
        //<div className="w-full bg-gray-200 space-x-4">
          //<FileUpload mode="basic" name="demo[]" auto url="https://primefaces.org/primereact/showcase/upload.php" accept=".csv" chooseLabel="Importar" className="p-mr-2 p-d-inline-block" onUpload={importCSV} />
          //<Button label="Exportar" icon="pi pi-upload" className="mr-4 p-button-help" onClick={exportCSV} />
          //</div>
        }
      </React.Fragment>
    )
  }


  const priceBodyTemplate = (rowData:any) => {
    return formatCurrency(rowData.price);
  }

  const ratingBodyTemplate = (rowData:any) => {
    return <Rating value={rowData.rating} readOnly cancel={false} />;
  }

  const statusBodyTemplate = (rowData:any) => {
    return <span className={`product-badge status-${rowData.inventoryStatus.toLowerCase()}`}>{rowData.inventoryStatus}</span>;
  }

  const actionBody = (rowData: any) => {
    return (
      <div className="justify-center text-sm align-middle space-x-2">
        <button className="px-2 py-1 text-white bg-blue-500 rounded-2xl" onClick={() => viewCategory(rowData)} >
Mostrar
        </button>
        <button className="px-2 py-1 text-white bg-green-500 rounded-2xl" onClick={() => editCategory(rowData)} >
Editar
        </button>
        <button className="px-2 py-1 text-white bg-red-500 rounded-2xl" onClick={() => deleteCategory(rowData)} >
          Eliminar
        </button>
      </div>
    );
  }

  const header = (
    <div className="table-header">
      <h5 className="p-mx-0 p-my-1">Categorias</h5>
      <span className="p-input-icon-left">
        <i className="pi pi-search" />
        <InputText type="search" onInput={(e) => setGlobalFilter(e.currentTarget.value)} placeholder="Buscar..." />
      </span>
    </div>
  );
  const productDialogFooter = (
    <>
      <Button label="Cancel" icon="pi pi-times" className="p-button-text" onClick={hideDialog} />
      <Button label="Save" icon="pi pi-check" className="p-button-text" onClick={saveProduct} />
    </>
  );
  const viewDialogFooter = (
    <>
      <Button label="Cancel" icon="pi pi-times" className="p-button-text" onClick={hideViewDialog} />
    </>
  );
  const deleteProductDialogFooter = (
    <React.Fragment>
      <Button label="No" icon="pi pi-times" className="p-button-text" onClick={hideDeleteProductDialog} />
      <Button label="Yes" icon="pi pi-check" className="p-button-text" onClick={()=>{}} />
    </React.Fragment>
  );
  const deleteProductsDialogFooter = (
    <React.Fragment>
      <Button label="No" icon="pi pi-times" className="p-button-text" onClick={hideDeleteProductsDialog} />
      <Button label="Yes" icon="pi pi-check" className="p-button-text" onClick={deleteSelectedCategories} />
    </React.Fragment>
  );

  console.log(selectedProducts);
  
  if(error) return <p>Fallo al cargar los datos</p>
    if(!data) return <p>Loading...</p>
      return (
        <div className="w-full h-screen p-12">
        <div className="h-full p-8 overflow-y-auto border-2 shadow-2xl rounded-xl">
          <div className="datatable-crud-demo">
            <Toast ref={toast} />

            <div className="card">
              <Toolbar className="p-mb-4" left={leftToolbarTemplate} right={rightToolbarTemplate}></Toolbar>

              <DataTable 
                ref={dt} 
                value={data.data!} 
                selection={selectedProducts} 
                onSelectionChange={(e) => setSelectedProducts(e.value)}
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
          </div>
        </div>
        </div>
      );
}

export default DataTableCrudDemo;
