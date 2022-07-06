import React, { useState, useRef, useEffect } from 'react';
import { Toast } from 'primereact/toast';
import { CustomButtonDelete, CustomButtonEdit, CustomButtonShow } from 'components/elements/buttons/CustomButtonActionsBody';
import { CustomDataTable, CustomDataTableColums, CustomTableActions, CustomTableToolbar } from 'components/elements/tables/CustomTable';
import DateExam from '../../admin/common/DateExam';
import { Badge } from 'primereact/badge';
import { changeStateExamById, createExam, deleteExamById, editExam, getExamsAllPaginate } from 'api/FetchData/evaluations/ExamsService';
import { useGetCustomSession } from 'hooks/useCustomSession';
import ExamDetailQuestionModal from './ExamDetailQuestionModal';
import ModalDelete from 'components/elements/modals/ModalDelete';
import CustomSpinner from '../utilities/CustomSpinner';
import ModalCreateExam from './ModalCreateExam';
import { Toolbar } from 'primereact/toolbar';
import { CustomButtonCreate } from 'components/elements/buttons/CustomButtons';
import ModalEditExam from './ModalEditExam';
import { tableRows } from 'types/Constantes';
import { CustomDataTableLazy } from 'components/elements/tables/CustomTableLazy';
import CustomInputSearch from '../forms/CustomInputSearch';

interface PropsExam {
  examsPaginate: { data: any[], total: number };
}

const TableExam = ({ examsPaginate }: PropsExam) => {
  let emptyProduct = {
    id: null,
    title: "",
  };
  const session = useGetCustomSession();
  const [visibleDetail, setVisibleDetail] = useState(false);
  const [data, setData] = useState(examsPaginate.data);
  const [totalRecords, setTotalRecords] = useState(examsPaginate.total);
  const toast = useRef<any>(null);
  const [stateLoading, setStateLoading] = useState<boolean>(false);
  const [visibleCreate, setVisibleCreate] = useState(false);
  const [visibleEdit, setVisibleEdit] = useState(false);
  const [visibleDelete, setVisibleDelete] = useState(false);
  const [exam, setExam] = useState<any>(emptyProduct);
  const [loading, setLoading] = useState(false);
  const [lazyParams, setLazyParams] = useState({
    first: 0,
    rows: tableRows,
    page: 0,
  });
  const [search, setSearch] = useState("");


  useEffect(() => {
    loadLazyData();
  }, [lazyParams]);

  const onPage = (event: any) => {
    setLazyParams(event);
  }

  const loadLazyData = () => {
    setLoading(true)
    getDataAll().finally(() => { setLoading(false) });
  }


  const getDataAll = async () => {
    const pagination = {
      rows: lazyParams.rows,
      page: lazyParams.page + 1,
      search,
    }
    const { data, total } = await getExamsAllPaginate(session?.accessToken, pagination);
    setData(data);
    setTotalRecords(total);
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

  const toastError = (message: any = "Ocurrio un error") => {
    toast.current.show({ severity: 'error', summary: 'Error', detail: message, life: 2000 });
  }
  const errorResponse = (message: any) => {
    setStateLoading(false);
    toastError(message);

  };
  const saveData = async (exam: any) => {
    setStateLoading(true);
    const responseOk = await createExam(exam, session?.accessToken).catch(errorResponse)
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      setStateLoading(false);
   //   setVisibleCreate(false);
    }
  }

  const editData = async (id: any, exam: any) => {
    setStateLoading(true);
    const responseOk = await editExam(id, exam, session?.accessToken).catch(errorResponse);
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      setStateLoading(false);
      setVisibleEdit(false);
    }
  }
  const deleteData = async () => {
    setStateLoading(true);
    const responseOk = await deleteExamById(exam.id, session?.accessToken).catch(errorResponse);
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      setStateLoading(false);
      setVisibleDelete(false);
    }

  }
  const changeStateExam = async (examItem: any) => {
    let id = examItem.id;
    let newState = examItem.state == 0 ? 1 : 0;
    const responseOk = await changeStateExamById(id, newState, session?.accessToken).catch(errorResponse);
    if (responseOk) {
      await getDataAll().catch(errorResponse);
    }
  }

  const showCreate = () => {
    setVisibleCreate(true);
  }

  const showDetail = (exam: any) => {
    setExam({ ...exam });
    setVisibleDetail(true);
  }
  const showEdit = (exam: any) => {
    setExam({ ...exam });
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
  const leftToolbarTemplate = () => {
    return (
      <CustomTableToolbar>
        <CustomButtonCreate onClick={showCreate} />
      </CustomTableToolbar>
    )
  }
  const rightToolbarTemplate = () => {
    return (
      <CustomTableToolbar>
        <CustomInputSearch onSubmit={handleSearch} />
      </CustomTableToolbar>
    )
  }

  const handleSearch = (value: string) => {
    setLazyParams({ ...lazyParams, page: 0, first: 0 });
    setSearch(value);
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



  return (
    <>
      <div className="">
        <div className="p-5 overflow-y-auto border-2 shadow-2xl rounded-xl">
          <div className="datatable-crud-demo">
            <Toast ref={toast} />
            <CustomSpinner state={stateLoading} />
            <div className="card">
              <Toolbar className="p-mb-4" left={leftToolbarTemplate} right={rightToolbarTemplate} />
              <CustomDataTableLazy
                titulo='EXÁMENES'
                search={search}
                value={data}
                lazyParams={lazyParams}
                totalRecords={totalRecords}
                onPage={onPage}
                loading={loading}
                selection={[]}
                onSelectionChange={null}
                actions={actionBody}
                colums={columns}
                isSelection={false}
              />
            </div>
            <ExamDetailQuestionModal
              exam={exam}
              visible={visibleDetail}
              close={() => setVisibleDetail(false)} />
            <ModalDelete
              item={exam}
              itemLabel={'title'}
              deleteData={deleteData}
              visible={visibleDelete}
              close={hideDelete}
            />
            <ModalCreateExam
              visible={visibleCreate}
              createExam={saveData}
              close={hideCreate}
              onError={toastError}
            />
            <ModalEditExam
              exam={exam}
              visible={visibleEdit}
              editExam={editData}
              close={hideEdit}
              onError={toastError}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default TableExam;
