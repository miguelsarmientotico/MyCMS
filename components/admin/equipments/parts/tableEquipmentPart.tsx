import React, { useState, useRef, useEffect } from 'react';
import { Toast } from 'primereact/toast';
import { Toolbar } from 'primereact/toolbar';
import type { Procedure } from 'types/ProcedureTypes';
import { useGetCustomSession } from 'hooks/useCustomSession';
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner';
import { useRouter } from 'next/router';
import ModalDelete from 'components/elements/modals/ModalDelete';
import ModalDeleteSelected from 'components/elements/modals/ModalDeleteSelected';
import { CustomButtonDelete, CustomButtonEdit, CustomButtonShow, CustomButtonShowLink } from 'components/elements/buttons/CustomButtonActionsBody';
import { CustomDataTable, CustomDataTableColums, CustomTableActions, CustomTableToolbar } from 'components/elements/tables/CustomTable';
import { CustomButtonCreate, CustomButtonCreateLink, CustomButtonDeleteToolbar } from 'components/elements/buttons/CustomButtons';
import { getEquipoInteractivoPartesById, getEquiposInteractivos } from 'api/FetchData/rest/InteractivosFetch';


import ModalDetailEquipment from './modals/ModalDetailEquipmentPart';
import ModalCreateEquipmentPart from './modals/ModalCreateEquipmentPart';
import ModalEditEquipmentPart from './modals/ModalEditEquipmentPart';
import { EquipmentPart } from 'types/equipment/EquipmentPart';
import { createEquipment, deleteEquipmentById, updateEquipmetById } from 'api/FetchData/procedures/EquipmentService';

interface PropsTableEquipmentPart {
  equipments: EquipmentPart[]
}

const TableEquipmentPart = ({ equipments }: PropsTableEquipmentPart) => {
  const router = useRouter();
  let emptyProduct: EquipmentPart = {
    id: 0,
    code: "",
    name: "",
    name_english: "",
    description_1: "",
    description_2:"",
    parent_id: "",
    cover: "",
    main:""
  };

  const [stateLoading, setStateLoading] = useState<boolean>(false);
  const session = useGetCustomSession();
  const [visibleCreate, setVisibleCreate] = useState(false);
  const [visibleEdit, setVisibleEdit] = useState(false);
  const [visibleDetail, setVisibleDetail] = useState(false);
  const [visibleDelete, setVisibleDelete] = useState(false);
  const [visibleDeleteSelected, setVisibleDeleteSelected] = useState(false);

  const [dataTable, setDataTable] = useState(equipments);
  const [currentItem, setCurrentItem] = useState<EquipmentPart>(emptyProduct);
  const [selectedItems, setSelectedItems] = useState<any>([]);

  const toast = useRef<any>(null);

  useEffect(() => {
    setDataTable(equipments);
  }, [equipments])

  const getDataAll = async () => {
    const equipmetId = router.query.equipo;
    const data = await getEquipoInteractivoPartesById(equipmetId, session?.accessToken);
    const equipmentsParte = data.equipments_recursive;
    setDataTable(equipmentsParte);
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
  const saveData = async (data: FormData) => {
    setStateLoading(true);
    const responseOk = await createEquipment(data, session?.accessToken).catch(errorResponse)
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      toastOk();
      setStateLoading(false);
      setVisibleCreate(false);

    }
  }

  const toastOk = () => {
    toast.current.show({ severity: 'success', summary: 'Operación Completada', detail: "Los cambios se guardaron", life: 2000 });
  }


  const deleteData = async () => {
    setStateLoading(true);
    const responseOk = await deleteEquipmentById(currentItem.id, session?.accessToken).catch(errorResponse);
    if (responseOk) {
      await getDataAll().catch(errorResponse); 
      toastOk();
      setStateLoading(false);
      setVisibleDelete(false);
    }


  }

  const deleteSelectedData = async () => {
    setStateLoading(true);
    await Promise.all(selectedItems.map(async (currentItem: any) => {
      await deleteEquipmentById(currentItem.id, session?.accessToken);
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

  const showDetail = (currentItem: EquipmentPart) => {
    setCurrentItem({ ...currentItem });
    setVisibleDetail(true);
  }
  const showEdit = (currentItem: EquipmentPart) => {
    setCurrentItem({ ...currentItem });
    setVisibleEdit(true);
  }
  const showDelete = (currentItem: EquipmentPart) => {
    setCurrentItem({ ...currentItem });
    setVisibleDelete(true);
  }
  const showDeleteSelected = () => {
    setVisibleDeleteSelected(true);
  }

  const editData = async (fullData: FormData) => {
    setStateLoading(true);
    const responseOk = await updateEquipmetById(currentItem.id, fullData, session?.accessToken).catch(errorResponse);
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      toastOk();
      setStateLoading(false);
      setVisibleEdit(false);

    }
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
   * Botones de accion CREAR, EDITAR, ELIMINAR de cada umo de los elementos de la tabla
   */
  const actionBody = (rowData: EquipmentPart) => {
    //<button className="px-2 py-1 text-white bg-blue-500 rounded-2xl" onClick={() => viewProcedure(rowData)} >
    return (
      <CustomTableActions>
        <CustomButtonShowLink
          href={{
            pathname: 'partes',
            query: { equipo: rowData.id, file: router.query.file }
          }}
          label="Partes"
        />
        <CustomButtonShow onClick={() => showDetail(rowData)}></CustomButtonShow>
        <CustomButtonEdit
          onClick={() => showEdit(rowData)}
        />

        <CustomButtonDelete onClick={() => showDelete(rowData)} />
      </CustomTableActions>
    );
  }


  const columns: CustomDataTableColums[] = [
    {
      name: 'id',
      title: 'ID',
      minWidth:"3rem"
    },
    {
      name: 'name',
      title: 'NOMBRE',
    },
    {
      name: 'name_english',
      title: 'NOMBRE EN INGLES',
    },
    {
      name: 'code',
      title: 'CÓDIGO',
      minWidth: '10rem'
    },

  ];



  return (
    <>
      <CustomSpinner state={stateLoading} />
      <Toast ref={toast} />
      <div className="">
        <div className='px-5 pb-4'>

          <div className="p-5 overflow-y-auto border-2 shadow-2xl rounded-xl">
            <div className="datatable-crud-demo">

              <div className="card">
                <Toolbar className="p-mb-4" left={leftToolbarTemplate} ></Toolbar>
                {dataTable &&
                  <CustomDataTable
                    titulo="EQUIPOS INTERACTIVOS"
                    value={dataTable}
                    selection={selectedItems}
                    onSelectionChange={(e: any) => setSelectedItems(e.value)}
                    actions={actionBody}
                    colums={columns}
                    minWithActionBody="15rem"
                  >
                  </CustomDataTable>
                }
              </div>

              <ModalCreateEquipmentPart
                close={hideCreate}
                visible={visibleCreate}
                createData={saveData}

              />
              <ModalEditEquipmentPart
                close={hideEdit}
                visible={visibleEdit}
                editData={editData}
                equipment={currentItem}

              />

              <ModalDelete
                item={currentItem}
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
              <ModalDetailEquipment
                equipment={currentItem}
                visible={visibleDetail}
                close={() => setVisibleDetail(false)} />
            </div>
          </div>
        </div>

      </div>
    </>
  );
}

export default TableEquipmentPart;
