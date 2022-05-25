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
import { getEquiposInteractivos } from 'api/FetchData/rest/InteractivosFetch';
import ModalDetailEquipment from './ModalDetailEquipment';
import ModalCreateEquipment from './ModalCreateEquipment';
import { createEquipment, deleteEquipmentById } from 'api/FetchData/procedures/EquipmentService';



const TableEquipment = ({ equipments }: any) => {
  const router = useRouter();
  let emptyProduct: any = {
    id: null,
    code: "",
    name: "",
    name_english: "",
    description_1: "",
    file_id: "",
  };

  const [stateLoading, setStateLoading] = useState<boolean>(false);
  const session = useGetCustomSession();
  const [visibleCreate, setVisibleCreate] = useState(false);
  const [visibleDetail, setVisibleDetail] = useState(false);
  const [visibleDelete, setVisibleDelete] = useState(false);
  const [visibleDeleteSelected, setVisibleDeleteSelected] = useState(false);

  const [dataTable, setDataTable] = useState(equipments);
  const [procedure, setProcedure] = useState<Procedure>(emptyProduct);
  const [selectedItems, setSelectedItems] = useState<any>([]);

  const toast = useRef<any>(null);

  useEffect(() => {
    setDataTable(equipments);
  }, [equipments])

  const getDataAll = async () => {
    const file_id = router.query.id;
    const res = await getEquiposInteractivos(file_id, session?.accessToken);
    const data = await res.data;
    setDataTable(data.data);
  }

  const hideCreate = () => {
    setVisibleCreate(false);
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
    const responseOk = await createEquipment(procedure, session?.accessToken).catch(errorResponse)
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      setStateLoading(false);
      setVisibleCreate(false);
    }
  }


  const deleteData = async () => {
    setStateLoading(true);
    await deleteEquipmentById(procedure.id, session?.accessToken).catch(errorResponse);
    await getDataAll().catch(errorResponse);
    setStateLoading(false);
    setVisibleDelete(false);

  }

  const deleteSelectedData = async () => {
    setStateLoading(true);
    await Promise.all(selectedItems.map(async (procedure: any) => {
      await deleteEquipmentById(procedure.id, session?.accessToken);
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

  const showDetail = (procedure: Procedure) => {
    setProcedure({ ...procedure });
    setVisibleDetail(true);
  }
  const showDelete = (procedure: Procedure) => {
    setProcedure({ ...procedure });
    setVisibleDelete(true);
  }
  const showDeleteSelected = () => {
    setVisibleDeleteSelected(true);
  }

  const checkValidDate = (input: string | undefined | null) => {
    if (input != null && input) {
      if (input.trim() != "")
        return true;
    }
    return false;
  }
  const leftToolbarTemplate = () => {
    return (
      <CustomTableToolbar>
        <CustomButtonCreateLink href={{
          pathname: 'equipos/crear',
          query: { file: router.query.id }
        }} />
        <CustomButtonDeleteToolbar onClick={showDeleteSelected} disabled={!selectedItems || !selectedItems.length} />
      </CustomTableToolbar>
    )
  }

  /**
   * Botones de accion CREAR, EDITAR, ELIMINAR de cada umo de los elementos de la tabla
   */
  const actionBody = (rowData: any) => {
    //<button className="px-2 py-1 text-white bg-blue-500 rounded-2xl" onClick={() => viewProcedure(rowData)} >
    return (
      <CustomTableActions>
         <CustomButtonShowLink
          href={{
            pathname: 'equipos/partes',
            query: { equipo: rowData.id  }
          }}
          label="Partes"
        />
        <CustomButtonShow onClick={() => showDetail(rowData)}></CustomButtonShow>
        <CustomButtonShowLink
          href={{
            pathname: 'equipos/editar',
            query: { id: rowData.id }
          }}
          label="Editar"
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
    {
      name: '',
      title: "URL",
      minWidth: "8rem",
      body: (rowData: any) => {
        return <>
          {checkValidDate(rowData?.url_iteractivo) && <CustomButtonShowLink
            href={{
              pathname: rowData.url_iteractivo,
            }}
            label="Compilado"
            target_blank={true}
          />}
        </>
      }
    }
  ];


  if (!dataTable) return <p className='ml-6'>Loading...</p>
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

              <ModalCreateEquipment
                visible={visibleCreate}
                createData={saveData}
                close={hideCreate}
              />
              <ModalDetailEquipment
                equipment={procedure}
                visible={visibleDetail}
                close={() => setVisibleDetail(false)} />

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

export default TableEquipment;
