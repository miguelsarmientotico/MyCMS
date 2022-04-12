import React, { useState, useRef, useEffect } from 'react';
import { Toast } from 'primereact/toast';
import { CustomButtonDelete, CustomButtonEdit, CustomButtonShow } from 'components/elements/buttons/CustomButtonActionsBody';
import { CustomDataTable, CustomDataTableColums, CustomTableActions } from 'components/elements/tables/CustomTable';
import DateExam from '../../admin/common/DateExam';
import Link from 'next/link';
import { begindDateExamLocal, endDateExamLocal } from 'api/FetchData/evaluations/UtilDate';
import ButtonExamDate from 'components/evaluations/admin/common/ButtonExamDate';
import { Badge } from 'primereact/badge';
import { changeStateExamById, deleteExamById, getExamsAll } from 'api/FetchData/evaluations/ExamsService';
import { useGetCustomSession } from 'hooks/useCustomSession';
import ExamDetailQuestionModal from '../ExamDetailQuestionModal';
import ModalDelete from 'components/elements/modals/ModalDelete';
import CustomSpinner from '../utilities/CustomSpinner';



const TableExam = ({ exams }: any) => {
  let emptyProduct = {
    id: null,
    title: "",
  };
  const session = useGetCustomSession();
  const [visibleDetail, setVisibleDetail] = useState(false);
  const [dataTable, setDataTable] = useState(exams);
  const toast = useRef<any>(null);
  const [stateLoading, setStateLoading] = useState<boolean>(false);
  const [visibleCreate, setVisibleCreate] = useState(false);
  const [visibleEdit, setVisibleEdit] = useState(false);
  const [visibleDelete, setVisibleDelete] = useState(false);
  const [visibleDeleteSelected, setVisibleDeleteSelected] = useState(false);
  const [exam, setExam] = useState<any>(emptyProduct);
  
  useEffect(() => {
    setDataTable(exams);
  }, [exams])

  const getDataAll = async () => {
    const res = await getExamsAll(session?.accessToken);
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
  const hideDeleteSelected = () => {
    setVisibleDeleteSelected(false);
  }

  const errorResponse = (message: any) => {
    setStateLoading(false);
    toast.current.show({ severity: 'error', summary: 'Error', detail: message, life: 2000 });
  };
  const saveData = async (user: any) => {
    /*setStateLoading(true);
    const responseOk = await createUser(user, session?.accessToken).catch(errorResponse)
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      setStateLoading(false);
      setVisibleCreate(false);
    }*/
  }

  const editData = async (id: any, user: any) => {
    /*setStateLoading(true);
    const responseOk = await editUser(id, user, session?.accessToken).catch(errorResponse);
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      setStateLoading(false);
      setVisibleEdit(false);
    }*/
  }
  const deleteData = async () => {
    setStateLoading(true);
    const responseOk = await deleteExamById(exam.id, session?.accessToken).catch(errorResponse);
    if(responseOk) {
      await getDataAll().catch(errorResponse);
      setStateLoading(false);
      setVisibleDelete(false);
    }
   
  }
  const changeStateExam = async (examItem: any) => {
    let id = examItem.id;
    //let newState = !examItem.state;
    let newState = examItem.state == 0 ? 1 : 0;
    const responseOk = await changeStateExamById(id, newState, session?.accessToken).catch(errorResponse);
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      setStateLoading(false);
      setVisibleEdit(false);
    }
  }


  const showCreate = () => {
    // setUser(emptyProduct);
    setVisibleCreate(true);
  }

  const showDetail = (exam: any) => {
     setExam({ ...exam });
    setVisibleDetail(true);
  }
  const showEdit = (user: any) => {
    //setUser({ ...user });
    setVisibleEdit(true);
  }
  const showDelete = (exam: any) => {
    setExam({ ...exam });
    setVisibleDelete(true);
  }


  /**
   * Botones de accion CREAR, EDITAR, ELIMINAR de cada umo de los elementos de la tabla
   */
  const actionBody = (rowData: any) => {
    //<button className="px-2 py-1 text-white bg-blue-500 rounded-2xl" onClick={() => viewProcedure(rowData)} >
    return (
      <CustomTableActions>
        <CustomButtonShow onClick={() => showDetail(rowData)}></CustomButtonShow>
        <CustomButtonEdit onClick={() => showEdit(rowData)} />
        <CustomButtonDelete onClick={() => showDelete(rowData)} />
      </CustomTableActions>
    );
  }


  const columns: CustomDataTableColums[] = [

    {
      name: 'title',
      title: 'EXAMEN',
      minWidth: '10rem',
    },

    {
      name: '',
      title: 'FECHAS',
      minWidth: '15rem',
      body: (rowData: any) => {
        return <>
          <DateExam exam={rowData}></DateExam>
        </>
      }
    },
    {
      name: 'exam_type.title',
      title: 'TIPO',
      minWidth: '10rem',
    },
    {
      name: '',
      title: 'ESTADO',
      body: (rowData: any) => {
        return <>
          {rowData.state === 1 ?
            <Badge value={"ACTIVADO"} className="mr-2" severity="info"></Badge>
            :
            <Badge value={"DESACTIVADO"} className="mr-2" severity="danger"></Badge>
          }

        </>
      }
    },
    {
      name: '',
      title: '',

      body: (rowData: any) => {
        return <>

          <button className="text-sm bg-white hover:bg-gray-100 text-gray-800 font-semibold py-2 px-4 border border-gray-400 rounded shadow"
            onClick={() => {
                changeStateExam(rowData);
            }}
          >
            {rowData.state === 1 ? <>DESACTIVAR</> : <>ACTIVAR</>}
          </button>
        </>
      }
    },

  ];


  if (!dataTable) return <p className='ml-6'>Loading...</p>
  return (
    <>
      <div className="">
        <div className="p-5 overflow-y-auto border-2 shadow-2xl rounded-xl">
          <div className="datatable-crud-demo">
            <Toast ref={toast} />
            <CustomSpinner state={stateLoading} />
            <div className="card">

              {dataTable &&
                <CustomDataTable
                  titulo="EXAMENES"
                  value={dataTable}
                  selection={[]}
                  onSelectionChange={null}
                  actions={actionBody}
                  colums={columns}
                  isSelection={false}
                  minWithActionBody="5rem"
                >
                </CustomDataTable>
              }
            </div>
            <ExamDetailQuestionModal exam={exam} visible={visibleDetail} close={()=>setVisibleDetail(false)} />
            <ModalDelete
                item={exam}
                itemLabel={'title'}
                deleteData={deleteData}
                visible={visibleDelete}
                close={hideDelete}
              />

          </div>
        </div>
      </div>
    </>
  );
}

export default TableExam;
