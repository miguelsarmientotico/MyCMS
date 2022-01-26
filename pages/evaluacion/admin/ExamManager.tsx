import Layout from 'components/evaluations/layouts/Layout';
import { getSession, useSession } from 'next-auth/client';
import { useRouter } from 'next/router';

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link';
import Pagination from 'components/evaluations/pagination/Pagination';
import { Badge } from 'primereact/badge';
import ExamDetailModal from 'components/evaluations/admin/ExamDetailModal';
import { Button } from 'primereact/button';
import ExamCreateModal from 'components/evaluations/admin/ExamCreateModal';
import { Toast } from 'primereact/toast';
import { confirmDialog } from 'primereact/confirmdialog';
import ExamEditModal from 'components/evaluations/admin/ExamEditModal';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getExamsAll, changeStateExamById, deleteExamById } from 'api/FetchData/evaluations/ExamsService';
import PageWithLayoutType from 'types/pageWithLayout';


export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);
  if (session) {
    const res = await getExamsAll(session.accessToken);
    const payload = await res.data;
    return {
      props: {
        examsData: payload.data
      }
    }
  }
  else {
    return {
      redirect: {
        destination: '/login',
        permanent: false,
      },
    }
  }
}


const ExamManager = ({ examsData }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const [session, loading] = useSession();
  const [exams, setExams] = useState<any[]>(examsData);
  const Router = useRouter();

  const [currentPage, setCurrentPage] = useState(1);
  const [currentTableData, setCurrentTableData] = useState<any>([]);
  const PageSize = 20;

  const [currentExam, setCurrentExam] = useState<any>();
  const [stateDetail, setStateDetail] = useState(false);
  const [stateEdit, setStateEdit] = useState(false);
  const [stateCreate, setStateCreate] = useState(false);
  const toast = useRef<any>(null);
  const acceptToast = () => {
    // deleteUser();
    toast.current.show({ severity: 'info', summary: 'Confirmación', detail: 'Operacion Exitosa', life: 3000 });
  }
  const errorToast = (message: any = "Ocurrio un error") => {
    toast.current.show({ severity: 'error', summary: 'Error', detail: message, life: 2000 });
  }


  const openModalEditar = (examItem: any) => {
    setStateEdit(true);
    setCurrentExam(examItem);
  }

  const getExams = async () => {
    const res = await getExamsAll(session?.accessToken);
    const payloadLevelData = await res.data;
    try {
      setExams(payloadLevelData.data);
    } catch (err) {
      console.log(err)
    }
  }

  const changeStateExam = (examItem: any) => {
    let id = examItem.id;
    let newState = examItem.state == 0 ? 1 : 0;
    changeStateExamById(id, newState, session?.accessToken).then((rpta) => {
      getExams();
    });
  }
  const pagination = () => {
    if (validarPaginacion()) {
      const firstPageIndex = (currentPage - 1) * PageSize;
      const lastPageIndex = firstPageIndex + PageSize;
      exams.slice(firstPageIndex, lastPageIndex);

      let data = exams.slice(firstPageIndex, lastPageIndex);
      setCurrentTableData(data);
    } else {
      setCurrentPage(1);
    }
  }

  const openModalDetail = (examItem: any) => {
    setStateDetail(true);
    setCurrentExam(examItem);
  }

  const errorResponse = ({ response }: any) => {
    if (response?.status == 501) {
      let message = response.data.message;
      errorToast(message);
    }
    else {
      errorToast();
    }

  }

  useEffect(() => {
    pagination();
  }, [currentPage, exams])

  const closeModalDetail = () => {
    setStateDetail(false);
  }
  const closeModalCreate = () => {
    setStateCreate(false);
  }
  const closeModalEdit = () => {
    setStateEdit(false);
  }

  const onSuccessSave = () => {
    acceptToast();
    getExams();
  }

  const deleteExam = async (id: any) => {
    deleteExamById(id, session?.accessToken).then(data => {
      getExams();
      acceptToast();
    }).catch(errorResponse);

  }
  const validarPaginacion = () => {
    const firstPageIndex = (currentPage - 1) * PageSize;

    if (exams.length > firstPageIndex) {
      return true;
    } else {
      return false;
    }
  }

  const confirm2 = (id: any) => {
    confirmDialog({
      message: '¿Quieres borrar este registro?',
      header: 'Confirmacion de Eliminacion',
      icon: 'pi pi-info-circle',
      acceptClassName: 'p-button-danger',
      accept: () => deleteExam(id)
    });
  }
  return (
    <div className="max-w-6xl mx-auto">
      <Toast ref={toast} />
      <div className="grid grid-flow-col justify-items-end mb-1">
        <div className="justify-self-start">
          <div className="font-bold text-2xl text-mainfontcolor mb-5">
            Exámenes
          </div>
        </div>
        <div className="">
          <Button label="Crear" icon="pi pi-plus" className=" p-button-sm p-button-info" onClick={() => setStateCreate(true)} />
        </div>
      </div>
      <div>
        <div className="flex flex-col">
          <div className="overflow-x-auto">
            <div className="py-2 align-middle inline-block min-w-full px-1">
              <div className="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-5/12"
                      >
                        Examen
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-4/12"
                      >
                        Fechas
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/12"
                      >
                        Tipo
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-4/12"
                      >
                        Estado
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-4/12"
                      >

                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-4/12"
                      >
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {currentTableData && exams.length == 0 && <tr>
                      <td colSpan={6} className='text-center  text-gray-500 p-3'>No hay examenes que mostrar</td>
                    </tr>}
                    {currentTableData.map((examItem: any) => (

                      <tr key={examItem.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{examItem.title}</div>
                              <div className="text-sm text-gray-500"></div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">Inicio: {examItem.begind_date}</div>
                          <div className="text-sm text-gray-500">Fin: {examItem.end_date}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {examItem.exam_type?.title}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {examItem.state == 1 ?
                            <Badge value={"ACTIVADO"} className="mr-2" severity="info"></Badge>
                            :
                            <Badge value={"DESACTIVADO"} className="mr-2" severity="danger"></Badge>
                          }

                        </td>
                        <td>
                          <button className="text-sm bg-white hover:bg-gray-100 text-gray-800 font-semibold py-2 px-4 border border-gray-400 rounded shadow"
                            onClick={() => {
                              changeStateExam(examItem);
                            }}
                          >
                            {examItem.state == 1 ? <>DESACTIVAR</> : <>ACTIVAR</>}
                          </button>
                        </td>

                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">

                          <button className="text-indigo-600 hover:text-indigo-900 " onClick={() => openModalDetail(examItem)}>
                            Mostrar
                          </button>
                          <button className="text-indigo-600 hover:text-indigo-900 mx-4" onClick={() => openModalEditar(examItem)}>
                            Editar
                          </button>
                          <button className="text-red-600 hover:text-red-800" onClick={() => confirm2(examItem.id)}>
                            Eliminar
                          </button>
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap justify-center flex-1 mt-3">
        <Pagination
          className="pagination-bar"
          currentPage={currentPage}
          totalCount={exams.length}
          pageSize={PageSize}
          onPageChange={(page: any) => setCurrentPage(page)}
        />
      </div>
      <ExamDetailModal exam={currentExam} visible={stateDetail} close={closeModalDetail}></ExamDetailModal>
      <ExamCreateModal visible={stateCreate} close={closeModalCreate} onSuccess={() => onSuccessSave()} onError={errorToast}></ExamCreateModal>
      <ExamEditModal exam={currentExam} visible={stateEdit} close={closeModalEdit} onSuccess={() => onSuccessSave()} onError={errorToast}></ExamEditModal>
    </div >
  )
}
(ExamManager as PageWithLayoutType).layout = Layout;
export default ExamManager
