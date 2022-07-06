import React, { useState, useRef, useEffect } from 'react';
import { Toast } from 'primereact/toast';
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner';
import { useRouter } from 'next/router';
import {  CustomButtonShow } from 'components/elements/buttons/CustomButtonActionsBody';
import { CustomDataTable, CustomDataTableColums, CustomTableActions, CustomTableToolbar } from 'components/elements/tables/CustomTable';
import DateExam from '../common/DateExam';
import ResultDetailQuestionModal from './ResultDetailQuestionModal';
import { tableRows } from 'types/Constantes';
import { getResultExamsPaginate } from 'api/FetchData/evaluations/ExamResultsService';
import { useGetCustomSession } from 'hooks/useCustomSession';
import CustomInputSearch from '../forms/CustomInputSearch';

import { CustomDataTableLazy } from 'components/elements/tables/CustomTableLazy';
import { Toolbar } from 'primereact/toolbar';


interface PropsResultManager {
  resultsPaginate: { data: any[], total: number };
}

const TableResultManager = ({ resultsPaginate }: PropsResultManager) => {
  const router = useRouter();
  const session = useGetCustomSession();
  const [stateLoading, setStateLoading] = useState<boolean>(false);
  const [visibleDetail, setVisibleDetail] = useState(false);
  const [data, setData] = useState(resultsPaginate.data);
  const [totalRecords, setTotalRecords] = useState(resultsPaginate.total);
  const [result, setResult] = useState<any>(null);
  const [currentExamTitle, setCurrentExamTitle] = useState<any>();

  const toast = useRef<any>(null);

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
    const { data, total } = await getResultExamsPaginate(session?.accessToken, pagination);
    setData(data);
    setTotalRecords(total);
  }


  const showDetail = (result: any, titleExam: any) => {
    setResult({ ...result });
    setCurrentExamTitle(titleExam);
    setVisibleDetail(true);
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

  /**
   * Botones de accion CREAR, EDITAR, ELIMINAR de cada umo de los elementos de la tabla
   */
  const actionBody = (rowData: any) => {
    //<button className="px-2 py-1 text-white bg-blue-500 rounded-2xl" onClick={() => viewProcedure(rowData)} >
    return (
      <CustomTableActions>
        <CustomButtonShow onClick={() => showDetail(rowData, rowData.exam?.title)}></CustomButtonShow>
      </CustomTableActions>
    );
  }


  const columns: CustomDataTableColums[] = [

    {
      name: 'exam.title',
      title: 'EXAMEN',
      minWidth: '10rem',
    },
    {
      name: '',
      title: 'FECHAS',
      minWidth: '15rem',
      body: (rowData: any) => {
        return <>
          <DateExam exam={rowData.exam}></DateExam>
        </>
      }
    },
    {
      name: 'usuario_to_string',
      title: 'USUARIO',
      minWidth: '15rem'
    },
    {
      name: 'correct',
      title: 'CORRECTAS',
      body: (rowData: any) => {
        return <div className='text-center'>{rowData.correct}</div>
      }
    },
    {
      name: 'incorrect',
      title: 'INCORRECTAS',
      body: (rowData: any) => {
        return <div className='text-center'>{rowData.incorrect}</div>
      }
    },
    {
      name: 'score',
      title: 'SCORE',
      body: (rowData: any) => {
        return <div className='text-center'>{rowData.score}</div>
      }

    },


  ];


 
  return (
    <>
      <CustomSpinner state={stateLoading} />
      <div className="">
        <div className="p-5 overflow-y-auto border-2 shadow-2xl rounded-xl">
          <div className="datatable-crud-demo">
            <Toast ref={toast} />
           
            <Toolbar className="p-mb-4"  left={rightToolbarTemplate} />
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
                minWithActionBody={"8rem"}
                colums={columns}
                isSelection={false}
              />

            <ResultDetailQuestionModal
              data={result}
              title={currentExamTitle}
              visible={visibleDetail}
              close={() => setVisibleDetail(false)} />

          </div>
        </div>
      </div>
    </>
  );
}

export default TableResultManager;
