import React, { useState, useRef, useEffect } from 'react';

import { Toast } from 'primereact/toast';
import { Toolbar } from 'primereact/toolbar';
import type { Procedure } from 'types/ProcedureTypes';

import { useGetCustomSession } from 'hooks/useCustomSession';
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner';
import { useRouter } from 'next/router';
import ModalDelete from 'components/elements/modals/ModalDelete';
import ModalDeleteSelected from 'components/elements/modals/ModalDeleteSelected';

import { CustomDataTable, CustomDataTableColums, CustomTableActions, CustomTableHeader, CustomTableToolbar } from 'components/elements/tables/CustomTable';
import { CustomButtonDelete, CustomButtonEdit, CustomButtonShow, CustomButtonShowLink, CustomButtonUpload } from 'components/elements/buttons/CustomButtonActionsBody';
import { CustomButtonCreate, CustomButtonDeleteToolbar } from 'components/elements/buttons/CustomButtons';
import ModalEditPlant from './modals/ModalEditPlant';
import ModalCreatePlant from './modals/ModalCreatePlant';
import { createPlant, deletePlantById, editPlantById, getPlantsByFile } from 'api/FetchData/plantasvirtuales/PlantaVirtualService';
import ModalDetailPlant from './modals/ModalDetailPlant';
import Link from 'next/link';
import { Button } from 'primereact/button';
import ModalUploadCompilado from './modals/ModalUploadCompilado';
import ModalEquipments from './modals/ModalEquipments';
const TablePlant = ({ plants }: any) => {
  const router = useRouter();


  let emptyProduct = {
    id: null,
    code: "",
    name: "",
    description: "",
    location: "",
    latitud: "",
    longitud: "",
    file_id: "",
  };

  const [stateLoading, setStateLoading] = useState<boolean>(false);
  const session = useGetCustomSession();
  const [visibleCreate, setVisibleCreate] = useState(false);
  const [visibleEdit, setVisibleEdit] = useState(false);
  const [visibleUpload, setVisibleUpload] = useState(false);
  const [visibleDetail, setVisibleDetail] = useState(false);
  const [visibleDelete, setVisibleDelete] = useState(false);
  const [visibleEquipments, setVisibleEquipments] = useState(false);
  const [visibleDeleteSelected, setVisibleDeleteSelected] = useState(false);

  const [dataTable, setDataTable] = useState(plants);
  const [currentIten, setCurrentItem] = useState<any>(emptyProduct);
  const [selectedItems, setSelectedItems] = useState<any>([]);


  const toast = useRef<any>(null);
  const dt = useRef(null);


  useEffect(() => {
    setDataTable(plants);
  }, [plants])

  const getDataAll = async () => {
    const file_id = router.query.file;
    const res = await getPlantsByFile(file_id, session?.accessToken);
    const data = await res.data;
    setDataTable(data.data);
  }

  const hideCreate = () => {
    setVisibleCreate(false);
  }
  const hideEdit = () => {
    setVisibleEdit(false);
  }
  const hideEquipments = () => {
    setVisibleEquipments(false);
  }
  const hideDelete = () => {
    setVisibleDelete(false);
  }
  const hideUpload = async (update: boolean) => {
    if (update) {
      await getDataAll().catch(errorResponse);
    }
    setVisibleUpload(false);

  }
  const hideDeleteSelected = () => {
    setVisibleDeleteSelected(false);
  }

  const toastOk = () => {
    toast.current.show({ severity: 'success', summary: 'Exito', detail: 'Los cambios se guardaron', life: 2000 });
  }
  const errorResponse = (message: any) => {
    setStateLoading(false);
    toast.current.show({ severity: 'error', summary: 'Error', detail: message, life: 2000 });
  };
  const saveData = async (formData: any) => {
    setStateLoading(true);
    const responseOk = await createPlant(formData, session?.accessToken).catch(errorResponse)
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      toastOk();
      setStateLoading(false);
      setVisibleCreate(false);
    }
  }

  const editData = async (id: any, data: any) => {
    setStateLoading(true);
    const responseOk = await editPlantById(id, data, session?.accessToken).catch(errorResponse);
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      toastOk()
      setStateLoading(false);
      setVisibleEdit(false);
    }
  }

  const editDataEquipments = async (id: any, formData: any) => {
    setStateLoading(true);
    const responseOk = await editPlantById(id, formData, session?.accessToken).catch(errorResponse);
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      toastOk()
      setStateLoading(false);
      setVisibleEquipments(false);
    }
  }
  const deleteData = async () => {
    setStateLoading(true);
    await deletePlantById(currentIten.id, session?.accessToken).catch(errorResponse);
    await getDataAll().catch(errorResponse);
    setStateLoading(false);
    setVisibleDelete(false);
  }

  const deleteSelectedData = async () => {
    setStateLoading(true);
    await Promise.all(selectedItems.map(async (item: any) => {
      await deletePlantById(item.id, session?.accessToken);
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

  const showEdit = (plant: any) => {
    setCurrentItem({ ...plant });
    setVisibleEdit(true);
  }
  const showUpload = (plant: any) => {
    setCurrentItem({ ...plant });
    setVisibleUpload(true);
  }

  const showEquipments = (plant: any) => {
    setCurrentItem({ ...plant });
    setVisibleEquipments(true);
  }

  const showDetail = (plant: any) => {
    setCurrentItem({ ...plant });
    setVisibleDetail(true);
  }
  const showDelete = (plant: any) => {
    setCurrentItem({ ...plant });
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

        <Link
          href={{ pathname: "plantasvirtuales/location", query: { file: router.query.file } }}
        >
          <a className="text-indigo-600 "  >
            <Button label={"Diagrama de Plantas"} className="p-button-outlined  p-button-sm" />
          </a>
        </Link>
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

        <CustomButtonShow label='Equipos' onClick={() => showEquipments(rowData)} />
        <CustomButtonShow onClick={() => showDetail(rowData)} />
        <CustomButtonEdit onClick={() => showEdit(rowData)} />
        <CustomButtonUpload onClick={() => showUpload(rowData)} onlyIcon={true}/>
        <CustomButtonDelete onClick={() => showDelete(rowData)} />
      </CustomTableActions>
    );
  }



  const columns: CustomDataTableColums[] = [
    {
      name: 'code',
      title: 'CÓDIGO',
      minWidth: '8rem'
    },
    {
      name: 'name',
      title: 'NOMBRE'
    },
    {
      name: '',
      title: "URL",
      minWidth: "8rem",
      body: (rowData: any) => {
        return <>
          {rowData?.description && <CustomButtonShowLink
            href={{
              pathname: "/plantasvirtuales",
              query: { path: rowData.description }
            }}
            label="Compilado"
            target_blank={true}
          />}
        </>
      }
    }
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
                    titulo="PLANTAS VIRTUALES"
                    value={dataTable}
                    selection={selectedItems}
                    onSelectionChange={(e: any) => setSelectedItems(e.value)}
                    actions={actionBody}
                    colums={columns}
                  >
                  </CustomDataTable>
                }
              </div>

              <ModalCreatePlant
                visible={visibleCreate}
                saveData={saveData}
                close={hideCreate}
              />
              <ModalEditPlant
                plant={currentIten}
                visible={visibleEdit}
                editData={editData}
                close={hideEdit}
              />
              <ModalUploadCompilado
                plant={currentIten}
                visible={visibleUpload}
                session={session}
                close={hideUpload}
                />
              <ModalEquipments
                plant={currentIten}
                visible={visibleEquipments}
                edit={editDataEquipments}
                close={hideEquipments}
              />
              <ModalDetailPlant
                plant={currentIten}
                visible={visibleDetail}
                close={() => setVisibleDetail(false)} />

              <ModalDelete
                item={currentIten}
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

export default TablePlant;
