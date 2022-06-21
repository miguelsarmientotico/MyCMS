import React, { useState, useRef, useEffect } from 'react';
import { Toast } from 'primereact/toast';
import { CustomButtonShow } from 'components/elements/buttons/CustomButtonActionsBody';
import { CustomDataTable, CustomDataTableColums, CustomTableActions, CustomTableToolbar } from 'components/elements/tables/CustomTable';
import DateExam from '../../admin/common/DateExam';
import ResultDetailModal from './ResultDetailModal';
import { EnumExamResultStatus, getExamsResultByUserIdPaginate } from 'api/FetchData/evaluations/ExamsService';
import { tableRows } from 'types/Constantes';
import { useGetCustomSession } from 'hooks/useCustomSession';
import CustomInputSearch from 'components/evaluations/admin/forms/CustomInputSearch';
import { CustomDataTableLazy } from 'components/elements/tables/CustomTableLazy';
import { Toolbar } from 'primereact/toolbar';
import CustomSelect from 'components/evaluations/admin/forms/CustomSelect';
import { FilterResultStatus } from '../utls/FilterResultStatus';

interface PropsTableResultExam {
  resultPaginate: { data: any[], total: number };
}

export const TYPE_EXAMENES_CON_RESULTADO = 4;
const TableResultExam = ({ resultPaginate }: PropsTableResultExam) => {

  const session = useGetCustomSession();
  const [visibleDetail, setVisibleDetail] = useState(false);
  const [dataTable, setDataTable] = useState(resultPaginate.data);
  const [totalRecords, setTotalRecords] = useState(resultPaginate.total);
  const [result, setResult] = useState<any>(null);
  const [currentExamTitle, setCurrentExamTitle] = useState<any>();

  const [type, setType] = useState(TYPE_EXAMENES_CON_RESULTADO);
  const toast = useRef<any>(null);

  const [loading, setLoading] = useState(false);
  const [lazyParams, setLazyParams] = useState({
    first: 0,
    rows: tableRows,
    page: 0,
  });

  const [search, setSearch] = useState("");

  const showDetail = (result: any, titleExam: any) => {
    setResult({ ...result });
    setCurrentExamTitle(titleExam);
    setVisibleDetail(true);
  }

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
      time: type
    }

    const { data, total } = await getExamsResultByUserIdPaginate(session?.id, session?.accessToken, pagination);
    setDataTable(data);
    setTotalRecords(total);


  }
  const handleSelectType = (value: any) => {
    setType(value);
    setLazyParams({ ...lazyParams, page: 0, first: 0 });
  }
  const leftToolbarTemplate = () => {

    return (<FilterResultStatus
      value={type}
      onChange={handleSelectType} />
    )
  }
  /**
   * Botones de accion CREAR, EDITAR, ELIMINAR de cada umo de los elementos de la tabla
   */
  const actionBody = (rowData: any) => {
    //<button className="px-2 py-1 text-white bg-blue-500 rounded-2xl" onClick={() => viewProcedure(rowData)} >

    if (rowData.customStatusResult == EnumExamResultStatus.RESUELTO) {
      return (
        <CustomTableActions>
          <CustomButtonShow onClick={() => showDetail(rowData.results[0], rowData.title)}></CustomButtonShow>
        </CustomTableActions>
      );
    }
    return <></>
  }


  const columns: CustomDataTableColums[] = [

    {
      name: 'title',
      title: 'EXAMEN',
      minWidth: '10rem',
    },
    {
      name: 'exam_type.title',
      title: 'TIPO',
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
      name: 'correct_to_string',
      title: 'CORRECTAS',
      body: (rowData: any) => {
        return <div className='text-center'>{rowData.correct_to_string}</div>
      }
    },
    {
      name: 'incorrect_to_string',
      title: 'INCORRECTAS',
      body: (rowData: any) => {
        return <div className='text-center'>{rowData.incorrect_to_string}</div>
      }
    },
    {
      name: 'score_to_string',
      title: 'SCORE',
      body: (rowData: any) => {
        return <div className='text-center'>{rowData.score_to_string}</div>
      }

    },


  ];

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



  return (
    <>
      <div className="">
        <div className="p-5 overflow-y-auto border-2 shadow-2xl rounded-xl">
          <div className="datatable-crud-demo">
            <Toast ref={toast} />
            <div className="card">

              <Toolbar className="p-mb-4" left={rightToolbarTemplate} right={leftToolbarTemplate} />

              <CustomDataTableLazy
                titulo={"RESULTADOS"}
                search={search}
                value={dataTable}
                lazyParams={lazyParams}
                totalRecords={totalRecords}
                onPage={onPage}
                loading={loading}
                selection={[]}
                onSelectionChange={null}
                actions={actionBody}
                colums={columns}
                isSelection={false}
                minWithActionBody="5rem"
              />
            </div>

            <ResultDetailModal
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

export default TableResultExam;
