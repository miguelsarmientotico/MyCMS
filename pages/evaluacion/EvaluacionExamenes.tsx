import Pagination from 'components/evaluations/pagination/Pagination';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getExamsByUserId, getExamsByUserIdPendientes } from 'api/FetchData/evaluations/ExamsService';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import LayoutUser from 'components/evaluations/layouts/LayoutUser';
import PageWithLayoutType from 'types/pageWithLayout';
import DateExam from 'components/evaluations/admin/common/DateExam';
import { begindDateExamLocal, endDateExamLocal } from 'api/FetchData/evaluations/UtilDate';
import { FilterExam } from 'components/evaluations/FilterExams';
import { ExamUserResult } from 'types/evaluations/ExamUserResult';
import { PAGE_SIZE } from 'types/Constantes';
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import useCustomSession from 'hooks/useCustomSession';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);

  if (session) {
    const idUser = session.id;
    const idArea = context.query.id;
    const data = await getExamsByUserIdPendientes(idUser, session.accessToken, idArea);
    return {
      props: {
        dataExams: data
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
const EvaluacionExamenes = ({ dataExams }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const { session, router } = useCustomSession("/login");
  const [exams, setExams] = useState<any[]>(dataExams);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentTableData, setCurrentTableData] = useState<ExamUserResult[]>([]);
  const [filtroCurrent, setFiltroCurrent] = useState<any>([]);
  const [loading, setLoading] = useState<any>(false);
  const pagination = () => {
    const firstPageIndex = (currentPage - 1) * PAGE_SIZE;
    const lastPageIndex = firstPageIndex + PAGE_SIZE;
    exams.slice(firstPageIndex, lastPageIndex);

    let data = exams.slice(firstPageIndex, lastPageIndex);
    setCurrentTableData(data);
  }

  const handleChange = (e: any) => {
    let idArea = e.value;
    setFiltroCurrent(e);
    getExamenesFiltro(idArea);
  }

  const getExamenesFiltro = async (idArea: any) => {
    setLoading(true)
    getExamsByUserIdPendientes(session?.id, session?.accessToken, idArea).then(data => {
      setLoading(false);
      setExams(data)
      setCurrentPage(1);
    }).catch(errorMessage => {
      setLoading(false);
    });

  }


  useEffect(() => {
    pagination();
  }, [currentPage, exams])

  useEffect(() => {
    setExams(dataExams);
  }, [dataExams])

  const fechaValidaParaResolverExamen = (examItem: any) => {
    let begind_date_local = begindDateExamLocal(examItem);
    let end_date_local = endDateExamLocal(examItem);
    return Date.now() > Date.parse(begind_date_local) && Date.now() < Date.parse(end_date_local);
  }
  return (
    <div className="max-w-4xl mx-auto">
      <CustomSpinner state={loading}></CustomSpinner>
      <div className="grid grid-flow-col justify-items-end mb-1">
        <div className="justify-self-start">
          <div className="font-bold text-2xl text-mainfontcolor mb-5">
            Exámenes
          </div>
          <div className='w-80'>
            <FilterExam handleChange={handleChange} filterCurrent={filtroCurrent} handleFilterDefault={setFiltroCurrent}></FilterExam>

          </div>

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
                    {currentTableData && currentTableData.length == 0 && <tr>
                      <td colSpan={5} className='text-center  text-gray-500 p-3'>No hay examenes pendientes para resolver</td>
                    </tr>}
                    {currentTableData.map((examItem) => (
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="">
                              <div className="text-sm font-medium text-gray-900">{examItem.title}</div>
                              <div className="text-sm text-gray-500"></div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <DateExam exam={examItem}></DateExam>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {examItem.exam_type?.title}
                        </td>
                        <td>

                        </td>

                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">


                          <span className="mr-2">
                            <Link href={{
                              pathname: '/evaluacion/TestWork',
                              query: { idExam: examItem.id }
                            }}>
                              {
                                fechaValidaParaResolverExamen(examItem) ?
                                  (
                                    <button className="text-indigo-600 hover:text-indigo-900">
                                      Resolver
                                    </button>
                                  )
                                  :
                                  (
                                    <button className="disabled:text-gray-300 disabled:opacity-50 cursor-not-allowed" disabled >
                                      Resolver
                                    </button>
                                  )
                              }
                            </Link> </span>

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
          pageSize={PAGE_SIZE}
          onPageChange={(page: any) => setCurrentPage(page)}
        />
      </div>

    </div >
  )
}

(EvaluacionExamenes as PageWithLayoutType).layout = LayoutUser;
export default EvaluacionExamenes
