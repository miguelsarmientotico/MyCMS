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
import ModalDetailEquipment from 'components/equipments/ModalDetailEquipment';
import DateExam from '../common/DateExam';
import ResultDetailQuestionModal from './ResultDetailQuestionModal';


const TableResultManager = ({ results }: any) => {
  const router = useRouter();

  const [stateLoading, setStateLoading] = useState<boolean>(false);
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


  if (!dataTable) return <p className='ml-6'>Loading...</p>
  return (
    <>
      <CustomSpinner state={stateLoading} />
      <div className="">
        <div className="p-5 overflow-y-auto border-2 shadow-2xl rounded-xl">
          <div className="datatable-crud-demo">
            <Toast ref={toast} />
            <div className="card">

              {dataTable &&
                <CustomDataTable
                  titulo="RESULTADOS DE LOS EXÁMENES"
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
