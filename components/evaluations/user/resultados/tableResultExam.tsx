import React, { useState, useRef, useEffect } from 'react';
import { Toast } from 'primereact/toast';
import { CustomButtonShow} from 'components/elements/buttons/CustomButtonActionsBody';
import { CustomDataTable, CustomDataTableColums, CustomTableActions} from 'components/elements/tables/CustomTable';
import DateExam from '../../admin/common/DateExam';
import ResultDetailModal from './ResultDetailModal';



const TableResultExam = ({ results }: any) => {


  const [visibleDetail, setVisibleDetail] = useState(false);
  const [dataTable, setDataTable] = useState(results);
  const [result, setResult] = useState<any>(null);
  const [currentExamTitle, setCurrentExamTitle] = useState<any>();

  const toast = useRef<any>(null);

  useEffect(() => {
    setDataTable(results);
  }, [results])

  const showDetail = (result: any, titleExam: any) => {
    setResult({ ...result });
    setCurrentExamTitle(titleExam);
    setVisibleDetail(true);
  }


  /**
   * Botones de accion CREAR, EDITAR, ELIMINAR de cada umo de los elementos de la tabla
   */
  const actionBody = (rowData: any) => {
    //<button className="px-2 py-1 text-white bg-blue-500 rounded-2xl" onClick={() => viewProcedure(rowData)} >
    return (
      <CustomTableActions>
        <CustomButtonShow onClick={() => showDetail(rowData.results[0], rowData.title)}></CustomButtonShow>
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
                  titulo="RESULTADOS"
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

export default TableResultExam;
