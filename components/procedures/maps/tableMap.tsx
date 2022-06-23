import React, { useState, useRef, useEffect } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Toast } from 'primereact/toast';
import { Toolbar } from 'primereact/toolbar';
import type { Procedure } from 'types/ProcedureTypes';

import { useGetCustomSession } from 'hooks/useCustomSession';
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner';
import { useRouter } from 'next/router';
import ModalDelete from 'components/elements/modals/ModalDelete';
import ModalDeleteSelected from 'components/elements/modals/ModalDeleteSelected';
import { createMap, deleteMapById, editMapById, getMapsByProcedure } from 'api/FetchData/procedures/MapService';
import ModalCreateMap from './ModalCreateMap';
import ModalEditMap from './ModalEditMap';
import { CustomDataTable, CustomDataTableColums, CustomTableActions, CustomTableHeader, CustomTableToolbar } from 'components/elements/tables/CustomTable';
import { CustomButtonDelete, CustomButtonEdit, CustomButtonShow, CustomButtonShowLink, CustomButtonShowLinkBlank, CustomButtonCreate as CustomButtonActionCreate } from 'components/elements/buttons/CustomButtonActionsBody';
import { CustomButtonCreate, CustomButtonDeleteToolbar } from 'components/elements/buttons/CustomButtons';


import ModalImages from './ModalImages';
import { createImage, deleteImageById, editImageById } from 'api/FetchData/procedures/MapImageService';
import { EnumTypeMap } from 'types/map/Map';
import { repeatWhen } from 'rxjs';
import ModalCreateCategory from './categories/ModalCreateCategory';
import { createCategory, editCategoryById } from 'api/FetchData/procedures/CategoriesService';
import { CategoryShapeUpdate, CategoryStore } from 'types/map/MapCategory';
import ModalEditCategory from './categories/ModaEditCategory';
const TableMap = ({ maps }: any) => {
  const router = useRouter();

  let emptyProduct = {
    id: null,
    code: "",
    title: "",
    description: "",
    type_data: 1,
    procedure_id: "",
    type_id: ""
  };

  const [stateLoading, setStateLoading] = useState<boolean>(false);
  const session = useGetCustomSession();
  const [visibleCreate, setVisibleCreate] = useState(false);
  const [visibleImages, setVisibleImages] = useState(false);
  const [visibleCreateCategory, setVisibleCreateCategory] = useState(false);
  const [visibleEditCategory, setVisibleEditCategory] = useState(false);
  const [visibleEdit, setVisibleEdit] = useState(false);
  const [visibleDelete, setVisibleDelete] = useState(false);
  const [visibleDeleteSelected, setVisibleDeleteSelected] = useState(false);

  const [dataTable, setDataTable] = useState(maps);
  const [currentIten, setCurrentItem] = useState<any>(emptyProduct);
  const [selectedItems, setSelectedItems] = useState<any>([]);
  console.log(dataTable)

  const toast = useRef<any>(null);
  const dt = useRef(null);



  useEffect(() => {
    setDataTable(maps);
  }, [maps])

  const getDataAll = async () => {
    const procedure_id = router.query.procedure;
    const res = await getMapsByProcedure(procedure_id, session?.accessToken);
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
  const hideCategories = () => {
    setVisibleCreateCategory(false);
  }
  const hideEditCategories = () => {
    setVisibleEditCategory(false);
  }
  const hideImages = async (state: boolean) => {
    if (state) {
      setStateLoading(true);
      await getDataAll().catch(errorResponse);
      setStateLoading(false);
    }
    setVisibleImages(false);


  }
  const hideDeleteSelected = () => {
    setVisibleDeleteSelected(false);
  }

  const errorResponse = (message: any) => {
    setStateLoading(false);
    toast.current.show({ severity: 'error', summary: 'Error', detail: message, life: 2000 });
  };
  const saveData = async (formData: any) => {
    setStateLoading(true);
    const responseOk = await createMap(formData, session?.accessToken).catch(errorResponse)
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      toastOk();
      setStateLoading(false);
      setVisibleCreate(false);
    }
  }


  const editData = async (id: any, procedure: any) => {
    setStateLoading(true);
    const responseOk = await editMapById(id, procedure, session?.accessToken).catch(errorResponse);
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      toastOk();
      setStateLoading(false);
      setVisibleEdit(false);
    }
  }
  const deleteData = async () => {
    setStateLoading(true);
    const responseOk = await deleteMapById(currentIten.id, session?.accessToken).catch(errorResponse);
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      toastOk();
      setStateLoading(false);
      setVisibleDelete(false);
    }

  }

  const deleteSelectedData = async () => {
    setStateLoading(true);
    await Promise.all(selectedItems.map(async (procedure: any) => {
      await deleteMapById(procedure.id, session?.accessToken);
    })).catch(errorResponse);
    await getDataAll().catch(errorResponse);
    setSelectedItems([]);
    setStateLoading(false);
    setVisibleDeleteSelected(false);
  }


  const showCreate = () => {
    setCurrentItem(emptyProduct);
    setVisibleCreate(true);
  }

  const showImages = (map: any) => {
    setCurrentItem(map);
    setVisibleImages(true);
  }


  const showCategories = (map: any) => {
    setCurrentItem(map);
    setVisibleCreateCategory(true);
  }

  const showEditCategories = (map: any) => {
    setCurrentItem(map);
    setVisibleEditCategory(true);
  }

  const showEdit = (procedure: Procedure) => {
    setCurrentItem({ ...procedure });
    setVisibleEdit(true);
  }
  const showDelete = (procedure: Procedure) => {
    setCurrentItem({ ...procedure });
    setVisibleDelete(true);
  }
  const showDeleteSelected = () => {
    setVisibleDeleteSelected(true);
  }
  const toastOk = () => {
    toast.current.show({ severity: 'success', summary: 'Exito', detail: 'Los cambios se guardaron', life: 2000 });
  }
  const saveMapImage = (formData: FormData) => {
    setStateLoading(true);
    return createImage(formData, session?.accessToken).then(response => {
      const action = response.data.data;
      toastOk();
      return action
    }).catch(errorResponse).finally(() => {
      setStateLoading(false);
    });
  }

  const editMapImage = (id: number, formData: FormData) => {
    setStateLoading(true);
    return editImageById(id, formData, session?.accessToken).then((response: any) => {
      const action = response.data.data;
      toastOk();
      return action;
    }).catch(errorResponse).finally(() => {
      setStateLoading(false);
    });
  }

  const deleteMapImage = (id: number) => {
    setStateLoading(true);
    return deleteImageById(id, session?.accessToken).then((data) => {
      toastOk();
      return data;
    }).catch(errorResponse).finally(() => setStateLoading(false));
  }

  const saveCategory = async (data: CategoryStore) => {
    setStateLoading(true);
    const responseOk = await createCategory(data, session?.accessToken).catch(errorResponse)
    if (responseOk) {
      toastOk();
      setStateLoading(false);
      setVisibleCreateCategory(false);
    }
  }

  const editCategory = (id: number, data: CategoryShapeUpdate) => {
    setStateLoading(true);
    return editCategoryById(id, data, session?.accessToken).then((response: any) => {
      toastOk();
      return response;
    }).catch(errorResponse).finally(() => {
      setStateLoading(false);
    });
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


    const typeMap = (map: any) => {

      let pathName = '/admin/interactivos/procedures/maps/alarm';
      if (map.type_id == EnumTypeMap.ALARMA) {
        pathName = '/admin/interactivos/procedures/maps/alarma'
      }
      if (map.type_id == EnumTypeMap.LAZO) {
        pathName = '/admin/interactivos/procedures/maps/lazo'
      }
      if (map.type_id == EnumTypeMap.ENCLAVAMIENTO) {
        pathName = '/admin/interactivos/procedures/maps/enclavamiento'
      }
      return {
        pathname: pathName,
        query: {
          map: map.id
        }
      }
    }

    const typeMapUser = (map: any) => {

      let type = 0;
      let pathName = '/planosInteractivos/enclavamientos';
      if (map.type_id == EnumTypeMap.ALARMA) {
        pathName = '/planosInteractivos/alarmas'
        type = EnumTypeMap.ALARMA;
      }
      if (map.type_id == EnumTypeMap.LAZO) {
        pathName = '/planosInteractivos/lazosControl'
        type = EnumTypeMap.LAZO;
      }
      if (map.type_id == EnumTypeMap.ENCLAVAMIENTO) {
        pathName = '/planosInteractivos/enclavamientos'
        type = EnumTypeMap.ENCLAVAMIENTO;
      }
      return {
        pathname: pathName,
        query: {
          type,
          file: router.query.file
        }
      }
    }


    return (
      <CustomTableActions>
        <CustomButtonShow onClick={() => showImages(rowData)} label="Referencias" />
        <CustomButtonShowLinkBlank
          href={typeMap(rowData)}
          label="Formas"
        />
        <CustomButtonShowLinkBlank
          href={typeMapUser(rowData)}
          label="Usuario"
        />
        <CustomButtonEdit onClick={() => showEdit(rowData)} onlyIcon={true} />
        <CustomButtonDelete onClick={() => showDelete(rowData)} onlyIcon={true} />

      </CustomTableActions>
    );
  }


  /**
   * Buscador
   */


  if (!dataTable) return <p>Loading...</p>

  const columns: CustomDataTableColums[] = [
    {
      name: 'code',
      title: 'CÓDIGO',
      minWidth: '10rem'
    },
    {
      name: 'title',
      title: 'TÍTULO'
    },

    {
      name: 'type.title',
      title: 'TIPO'
    },
    {
      name: '',
      title: 'Categorías',
      body: (raw: any) => {
        if (raw.type_id != EnumTypeMap.ENCLAVAMIENTO)
          return "";
        return <>
          <div className='text-center space-x-3'>
            <CustomButtonActionCreate onClick={() => { showCategories(raw) }} onlyIcon={true} />
            <CustomButtonEdit onClick={() => { showEditCategories(raw) }} onlyIcon={true} />
          </div>
        </>
      },

    },
    {
      name: '',
      title: 'Referencias',
      body: (raw: any) => {
        return <div className='text-center'>{raw?.attachments_count}</div>
      },
    },


  ];
  return (
    <>
      <CustomSpinner state={stateLoading} />
      <div className="">
        <div className='px-5 pb-4'>

          <div className="p-5 overflow-y-auto border-2 shadow-2xl rounded-xl">
            <div className="datatable-crud-demo">
              <Toast ref={toast} />
              <div className="card">
                <Toolbar className="p-mb-4" left={leftToolbarTemplate} ></Toolbar>
                {dataTable &&
                  <CustomDataTable
                    titulo="PLANOS INTERACTIVOS"
                    value={dataTable}
                    selection={selectedItems}
                    onSelectionChange={(e: any) => setSelectedItems(e.value)}
                    actions={actionBody}
                    colums={columns}
                    minWithActionBody="20rem"
                  >
                  </CustomDataTable>
                }
              </div>

              <ModalCreateMap
                visible={visibleCreate}
                saveData={saveData}
                close={hideCreate}

              />
              <ModalEditMap
                map={currentIten}
                visible={visibleEdit}
                editData={editData}
                close={hideEdit}
                createAction={saveMapImage}
                deleteAction={deleteMapImage}
                editAction={editMapImage}
              />

              <ModalDelete
                item={currentIten}
                itemLabel={'title'}
                deleteData={deleteData}
                visible={visibleDelete}
                close={hideDelete}
              />

              <ModalImages
                visible={visibleImages}
                map={currentIten}
                close={hideImages}
                create={saveMapImage}
                deleteById={deleteMapImage}
                edit={editMapImage}
              />
              <ModalCreateCategory
                visible={visibleCreateCategory}
                map={currentIten}
                close={hideCategories}
                create={saveCategory}
              />

              <ModalEditCategory
                visible={visibleEditCategory}
                map={currentIten}
                close={hideEditCategories}
                edit={editCategory}
              />

              <ModalDeleteSelected
                items={selectedItems}
                itemLabel={'title'}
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

export default TableMap;
