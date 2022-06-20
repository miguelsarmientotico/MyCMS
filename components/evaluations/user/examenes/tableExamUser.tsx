import React, { useState, useRef, useEffect } from 'react';
import { Toast } from 'primereact/toast';
import { CustomButtonShow } from 'components/elements/buttons/CustomButtonActionsBody';
import { CustomDataTable, CustomDataTableColums, CustomTableActions } from 'components/elements/tables/CustomTable';
import DateExam from '../../admin/common/DateExam';
import ResultDetailModal from '../resultados/ResultDetailModal';
import Link from 'next/link';
import { begindDateExamLocal, endDateExamLocal } from 'api/FetchData/evaluations/UtilDate';
import ButtonExamDate from 'components/evaluations/admin/common/ButtonExamDate';


interface PropsTableExamUser {
  exams: any;
  title?: string;
}
const TableExamUser = ({ exams, title = "EXÁMENES" }: PropsTableExamUser) => {


  const [visibleDetail, setVisibleDetail] = useState(false);
  const [dataTable, setDataTable] = useState(exams);
  const [result, setResult] = useState<any>(null);
  const [currentExamTitle, setCurrentExamTitle] = useState<any>();

  const toast = useRef<any>(null);

  useEffect(() => {
    setDataTable(exams);
  }, [exams])

  const showDetail = (result: any, titleExam: any) => {
    setResult({ ...result });
    setCurrentExamTitle(titleExam);
    setVisibleDetail(true);
  }

  const fechaValidaParaResolverExamen = (examItem: any) => {
    let begind_date_local = begindDateExamLocal(examItem);
    let end_date_local = endDateExamLocal(examItem);
    return Date.now() > Date.parse(begind_date_local) && Date.now() < Date.parse(end_date_local);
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

              {dataTable &&
                <CustomDataTable
                  titulo={title}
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

export default TableExamUser;
