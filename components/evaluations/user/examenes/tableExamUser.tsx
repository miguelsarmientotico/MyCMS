import React, { useState, useRef, useEffect } from 'react';
import { Toast } from 'primereact/toast';
import { CustomButtonShow } from 'components/elements/buttons/CustomButtonActionsBody';
import { CustomDataTable, CustomDataTableColums, CustomTableActions, CustomTableToolbar } from 'components/elements/tables/CustomTable';
import DateExam from '../../admin/common/DateExam';
import ResultDetailModal from '../resultados/ResultDetailModal';
import Link from 'next/link';
import { begindDateExamLocal, endDateExamLocal } from 'api/FetchData/evaluations/UtilDate';
import ButtonExamDate from 'components/evaluations/admin/common/ButtonExamDate';
import { tableRows } from 'types/Constantes';
import { getExamsByUserIdPaginate } from 'api/FetchData/evaluations/ExamsService';
import { useGetCustomSession } from 'hooks/useCustomSession';
import CustomInputSearch from 'components/evaluations/admin/forms/CustomInputSearch';
import { Toolbar } from 'primereact/toolbar';
import { CustomDataTableLazy } from 'components/elements/tables/CustomTableLazy';
import CustomSelect from 'components/evaluations/admin/forms/CustomSelect';
import { FilterExamStatus } from '../utls/FilterExamStatus';

export const TYPE_RESOLVER_AHORA = 1;

interface PropsTableExamUser {
  examsPaginate: { data: any[], total: number };
  area: { label: string, value: any };
}


const TableExamUser = ({ examsPaginate, area = { label: "", value: "" } }: PropsTableExamUser) => {

  const session = useGetCustomSession();
  const [dataTable, setDataTable] = useState(examsPaginate.data);
  const [totalRecords, setTotalRecords] = useState(examsPaginate.total);

  const toast = useRef<any>(null);
  const [loading, setLoading] = useState(false);
  const [lazyParams, setLazyParams] = useState({
    first: 0,
    rows: tableRows,
    page: 0,
  });

  const [search, setSearch] = useState("");

  const [type, setType] = useState<any>(TYPE_RESOLVER_AHORA);
  const resetForm = useRef<any>(null);

  useEffect(() => {
    loadLazyData();
  }, [lazyParams]);

  useEffect(() => {
    resetSearchForm();
    setLazyParams({ ...lazyParams, page: 0, first: 0 });
  }, [area]);

  const resetSearchForm = () => {
    setSearch("");
    resetForm.current();
  }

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

    const idArea = area.value;
    const { data, total } = await getExamsByUserIdPaginate(session?.id, session?.accessToken, idArea, pagination);
    setDataTable(data);
    setTotalRecords(total);


  }


  /**
   * Botones de accion CREAR, EDITAR, ELIMINAR de cada umo de los elementos de la tabla
   */
  const actionBody = (rowData: any) => {
    //<button className="px-2 py-1 text-white bg-blue-500 rounded-2xl" onClick={() => viewProcedure(rowData)} >
    return (
      <CustomTableActions>

        <ButtonExamDate
          exam={rowData}
          label="Resolver"
          href={{
            pathname: '/evaluacion/TestWork',
            query: { idExam: rowData.id }
          }} />

      </CustomTableActions>
    );
  }

  const rightToolbarTemplate = () => {
    return (
      <CustomTableToolbar>
        <CustomInputSearch onSubmit={handleSearch} reset={resetForm} />
      </CustomTableToolbar>
    )
  }

  const handleSelectType = (value: any) => {
    setType(value);
    setLazyParams({ ...lazyParams, page: 0, first: 0 });
  }
  const leftToolbarTemplate = () => {

    return (
      <FilterExamStatus
        value={type}
        onChange={handleSelectType} />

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

  ];


  if (!dataTable) return <p className='ml-6'>Loading...</p>
  return (
    <>
      <div className="">
        <div className="p-5 overflow-y-auto border-2 shadow-2xl rounded-xl">
          <div className="datatable-crud-demo">
            <Toast ref={toast} />
            <div className="card">
              <Toolbar className="p-mb-4" left={rightToolbarTemplate} right={leftToolbarTemplate} />

              <CustomDataTableLazy
                titulo={area.label}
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
              />
            </div>



          </div>
        </div>
      </div>
    </>
  );
}

export default TableExamUser;
