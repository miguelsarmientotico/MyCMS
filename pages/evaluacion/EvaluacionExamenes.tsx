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
import TableExamUser from 'components/evaluations/user/examenes/tableExamUser';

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
        destination: `/login?origin=${context.resolvedUrl}`,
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
      <div className='mt-2'>
        <TableExamUser exams={exams}></TableExamUser>
      </div>


    </div >
  )
}

(EvaluacionExamenes as PageWithLayoutType).layout = LayoutUser;
export default EvaluacionExamenes
