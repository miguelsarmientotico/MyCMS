import Pagination from 'components/evaluations/pagination/Pagination';
import { useEffect, useState } from 'react';
import ResultDetailModal from 'components/evaluations/admin/ResultDetailModal';
import { getExamsByUserId } from 'api/FetchData/evaluations/ExamsService';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import LayoutUser from 'components/evaluations/layouts/LayoutUser';
import { Badge } from 'primereact/badge';
import PageWithLayoutType from 'types/pageWithLayout';
import DateExam from 'components/evaluations/admin/common/DateExam';
import { endDateExamLocal } from 'api/FetchData/evaluations/UtilDate';
import { PAGE_SIZE } from 'types/Constantes';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import useCustomSession from 'hooks/useCustomSession';


export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);

  console.log("hola");
  const esExamenPasado = (examItem: any) => {
    let end_date_local = endDateExamLocal(examItem);
    console.log(Date.now() > Date.parse(end_date_local), Date.now(), Date.parse(end_date_local))
    return (Date.now() > Date.parse(end_date_local));
  }
  const tieneResultados = (examItem: any) => {
    return examItem?.results?.length > 0
  }
  const filtrarExamenesResueltos = (data: any[]) => {
    console.log(data);
    data = data.filter(item => esExamenPasado(item) && tieneResultados(item))
    return data;
  }

  if (session) {
    console.log("HOLA");
    const idUser = session.id;
    const res = await getExamsByUserId(idUser, session.accessToken);
    const payload = await res.data;
    let data = filtrarExamenesResueltos(payload.data);
    return {
      props: {
        dataExams: data,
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

const EvaluacionResultados = ({ dataExams}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const { session, router } = useCustomSession("/login");
  const [exams, setExams] = useState<any[]>(dataExams);
  const [stateDetail, setStateDetail] = useState(false);
  const [currentResult, setCurrentResult] = useState<any>();
  const [currentPage, setCurrentPage] = useState(1);
  const [currentTableData, setCurrentTableData] = useState<any[]>([]);
  const [currentExamTitle, setCurrentExamTitle] = useState<any>();

  const openDetail = (result: any,titleExam:any) => {
    setCurrentResult(result);
    setCurrentExamTitle(titleExam);
    setStateDetail(true);
  }
  const pagination = () => {
    const firstPageIndex = (currentPage - 1) * PAGE_SIZE;
    const lastPageIndex = firstPageIndex + PAGE_SIZE;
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

  const valuesDefaultNoResuelto = () => {
    return <>  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
      -
    </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        -
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        -
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        <Badge value={"NO RESUELTO"} className="mr-2" severity="danger"></Badge>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        <button className="disabled:text-gray-300 disabled:opacity-50 cursor-not-allowed" >
          Mostrar
        </button>
      </td>
    </>
  }
  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-flow-col justify-items-end mb-1">
        <div className="justify-self-start">
          <div className="font-bold text-2xl text-mainfontcolor mb-5">
            Resultados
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
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/12"
                      >
                        Tipo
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
                        Resuelto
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
                      <td colSpan={7} className='text-center  text-gray-500 p-3'>No hay resultados que mostrar</td>
                    </tr>}
                    {currentTableData.map((examItem) => (

                      <tr key={examItem.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {examItem?.title}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {examItem.exam_type?.title}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <DateExam exam={examItem}></DateExam>
                        </td>

                        {examItem?.results[0] ?
                          <><td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {examItem?.results[0]?.correct}
                          </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {examItem?.results[0]?.incorrect}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {examItem?.results[0]?.score}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              <Badge value={"RESUELTO"} className="mr-2" severity="primary"></Badge>
                            </td>

                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              <button className="text-indigo-600 hover:text-indigo-900 " onClick={() => openDetail(examItem?.results[0],  examItem?.title)}>
                                Mostrar
                              </button>
                            </td>
                          </>
                          : valuesDefaultNoResuelto()

                        }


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

      <ResultDetailModal data={currentResult} title={currentExamTitle} visible={stateDetail} close={() => setStateDetail(false)} />
    </div >
  )
}
(EvaluacionResultados as PageWithLayoutType).layout = LayoutUser;
export default EvaluacionResultados
