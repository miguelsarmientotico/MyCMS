import ResultDetailModal from 'components/evaluations/admin/ResultDetailModal';
import Pagination from 'components/evaluations/pagination/Pagination';
import Layout from 'components/evaluations/layouts/Layout';
import { useRouter } from 'next/router';

import React, { useEffect, useState } from 'react'
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getResultExams } from 'api/FetchData/evaluations/ExamResultsService';
import PageWithLayoutType from 'types/pageWithLayout';
import DateExam from 'components/evaluations/admin/common/DateExam';
import { PAGE_SIZE } from 'types/Constantes';
import ResultDetailQuestionModal from 'components/evaluations/admin/ResultDetailQuestionModal';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import useCustomSession from 'hooks/useCustomSession';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);
  if (session) {
    const res = await getResultExams(session.accessToken);
    const payload = await res.data;
    return {
      props: {
       examResults: payload.data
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


const ResultManager = ({ examResults }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const { session, router } = useCustomSession("/login");
  const [results, setResults] = useState<any[]>(examResults);
  const Router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [currentTableData, setCurrentTableData] = useState<any>([]);
  const [currentExamTitle, setCurrentExamTitle] = useState<any>();
  const [stateDetail, setStateDetail] = useState(false);
  const [currentResult, setCurrentResult] = useState<any>();
  const PageSize = PAGE_SIZE;


  const getResults = async () => {
    const res = await getResultExams(session?.accessToken);
    const payloadLevelData = await res.data;
    try {
      setResults(payloadLevelData.data);
    } catch (err) {
      console.log(err)
    }
  }

  const openDetail = (result: any, titleExam:any) => {
    setCurrentResult(result);
    setCurrentExamTitle(titleExam);
    setStateDetail(true);
  }

  const pagination = () => {
    const firstPageIndex = (currentPage - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    results.slice(firstPageIndex, lastPageIndex);

    let data = results.slice(firstPageIndex, lastPageIndex);
    setCurrentTableData(data);
  }


  useEffect(() => {
    pagination();
  }, [currentPage, results])

  return (
    <div className="mt-10 max-w-6xl mx-auto">
      <div className="font-bold text-2xl text-mainfontcolor mb-5">
        Resultados de los Examenes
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
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-5/12"
                      >
                        Fechas
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-4/12"
                      >
                        Usuario
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/12"
                      >
                        Correctas
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-4/12"
                      >
                        Incorrectas
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-4/12"
                      >
                        Puntaje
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
                    {currentTableData && results.length == 0 && <tr>
                      <td colSpan={7} className='text-center  text-gray-500 p-3'>No hay resultados que mostrar</td>
                    </tr>}
                    {currentTableData.map((resultItem: any) => (

                      <tr key={resultItem.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {resultItem.exam?.title}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <DateExam exam={resultItem.exam}></DateExam>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {resultItem.user?.name} {resultItem.user?.surname}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {resultItem.correct}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {resultItem.incorrect}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {resultItem.score}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <button className="text-indigo-600 hover:text-indigo-900 " onClick={() => openDetail(resultItem, resultItem.exam?.title)}>
                            Mostrar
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
          totalCount={results.length}
          pageSize={PageSize}
          onPageChange={(page: any) => setCurrentPage(page)}
        />
      </div>

      <ResultDetailQuestionModal data={currentResult} title={currentExamTitle} visible={stateDetail} close={() => setStateDetail(false)} />
       
    </div >




  )
}
(ResultManager as PageWithLayoutType).layout = Layout;
export default ResultManager
