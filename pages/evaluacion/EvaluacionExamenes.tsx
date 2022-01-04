import Pagination from 'components/evaluations/pagination/Pagination';
import { getSession, useSession } from 'next-auth/client';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getExamsByUserId } from 'api/FetchData/evaluations/ExamsService';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import LayoutUser from 'components/evaluations/layouts/LayoutUser';
import PageWithLayoutType from 'types/pageWithLayout';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);


  const esExamenPasado = (examItem: any) => {
    return (Date.now() > Date.parse(examItem.end_date));
  }
  const filtrarExamenesPendientes = (data: any[]) => {
    data = data.filter(item => !esExamenPasado(item))
    return data;
  }

  if (session) {
    const idUser = session.id;
    const res = await getExamsByUserId(idUser, session.accessToken);
    const payload = await res.data;
    let data = filtrarExamenesPendientes(payload.data);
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

  const Router = useRouter();
  const [session, loading] = useSession();

  const [exams, setExams] = useState<any[]>(dataExams);

  const [currentPage, setCurrentPage] = useState(1);
  const [currentTableData, setCurrentTableData] = useState<any>([]);
  const PageSize = 20;

  const pagination = () => {
    const firstPageIndex = (currentPage - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    exams.slice(firstPageIndex, lastPageIndex);

    let data = exams.slice(firstPageIndex, lastPageIndex);
    setCurrentTableData(data);
  }

  useEffect(() => {
    pagination();
  }, [currentPage, exams])

  useEffect(() => {
    setExams(dataExams);
  }, [dataExams])
  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-flow-col justify-items-end mb-1">
        <div className="justify-self-start">
          <div className="font-bold text-2xl text-mainfontcolor mb-5">
            Exámenes
          </div>
        </div>
      </div>
      <div>
        <div className="flex flex-col">
          <div className="-my-2 overflow-x-auto  sm:-mx-6 lg:-mx-8">
            <div className="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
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
                    {currentTableData.map((examItem: any) => (
                      <tr>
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
                        <td>

                        </td>

                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">


                          <span className="mr-2">
                            <Link href={{
                              pathname: '/evaluacion/TestWork',
                              query: { idExam: examItem.id }
                            }}>
                              {

                                (Date.now() > Date.parse(examItem.begind_date) && Date.now() < Date.parse(examItem.end_date)) ?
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
          pageSize={PageSize}
          onPageChange={(page: any) => setCurrentPage(page)}
        />
      </div>

    </div >
  )
}

(EvaluacionExamenes as PageWithLayoutType).layout = LayoutUser;
export default EvaluacionExamenes
