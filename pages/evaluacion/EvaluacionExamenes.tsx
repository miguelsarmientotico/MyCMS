
import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { getAreasExam, getExamsByUserId, getExamsByUserIdPaginate, getExamsByUserIdPendientes } from 'api/FetchData/evaluations/ExamsService';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import LayoutUser from 'components/evaluations/layouts/LayoutUser';
import PageWithLayoutType from 'types/pageWithLayout';
import { FilterExam } from 'components/evaluations/FilterExams';
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import TableExamUser from 'components/evaluations/user/examenes/tableExamUser';
import useCustomSession from 'hooks/useCustomSession';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);


  if (session) {
    const idUser = session.id;
    const idArea = context.query.id;

    const getExamByUser = getExamsByUserIdPaginate(idUser, session.accessToken, idArea);
    const areas = getAreasExam(session.accessToken);


    const [data, areasExam] = await Promise.all([getExamByUser, areas]);
    return {
      props: {
        dataExams: data,
        areasExam,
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


const EvaluacionExamenes = ({ dataExams, areasExam }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const { session, router } = useCustomSession("/login");  
  const [filtroCurrent, setFiltroCurrent] = useState<any>([]);
  const [loading, setLoading] = useState<any>(false);

  const handleChange = (e: any) => {
    setFiltroCurrent(e);
  }

  return (
    <div className="max-w-4xl mx-auto">
      <CustomSpinner state={loading}></CustomSpinner>
      <div className="mb-3">
        <div className="font-bold text-2xl text-mainfontcolor mb-5">
          Exámenes
        </div>
        <div className='w-96'>
          <FilterExam areas={areasExam} handleChange={handleChange} filterCurrent={filtroCurrent} handleFilterDefault={setFiltroCurrent}></FilterExam>
        </div>
      </div>

      <div className='mt-2'>
        <TableExamUser examsPaginate={dataExams} area={filtroCurrent}></TableExamUser>
      </div>


    </div >
  )
}

(EvaluacionExamenes as PageWithLayoutType).layout = LayoutUser;
export default EvaluacionExamenes
