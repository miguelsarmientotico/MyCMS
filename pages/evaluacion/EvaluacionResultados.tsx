
import { useEffect, useState } from 'react';
import ResultDetailModal from 'components/evaluations/user/resultados/ResultDetailModal';
import { getExamsByUserId, getExamsResultByUserIdPaginate } from 'api/FetchData/evaluations/ExamsService';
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
import TableResultExam from 'components/evaluations/user/resultados/tableResultExam';


export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);

 
  if (session) {
    const idUser = session.id;
    const dataPaginada = await getExamsResultByUserIdPaginate(idUser, session.accessToken);
    return {
      props: {
        dataPaginada,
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

const EvaluacionResultados = ({ dataPaginada}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const { session, router } = useCustomSession("/login");
  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-flow-col justify-items-end mb-1">
        <div className="justify-self-start">
          <div className="font-bold text-2xl text-mainfontcolor mb-5">
            Resultados
          </div>
        </div>
      </div>
    
      <TableResultExam resultPaginate={dataPaginada}></TableResultExam>
    
    </div >
  )
}
(EvaluacionResultados as PageWithLayoutType).layout = LayoutUser;
export default EvaluacionResultados
