import Pagination from 'components/evaluations/pagination/Pagination';
import { useEffect, useState } from 'react';
import ResultDetailModal from 'components/evaluations/user/resultados/ResultDetailModal';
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
import TableResultExam from 'components/evaluations/user/resultados/tableResultExam';


export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);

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
    setCorrectIncorrectScore(data);
    return data;
  }
  const setCorrectIncorrectScore = (data:any[]) => {
    data.forEach(examResult =>{
      examResult.correct_to_string = examResult?.results[0]?.correct;
      examResult.incorrect_to_string = examResult?.results[0]?.incorrect;
      examResult.score_to_string = examResult?.results[0]?.score;
    });
  }


  if (session) {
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
        destination: `/login?origin=${context.resolvedUrl}`,
        permanent: false,
      },
    }
  }
}

const EvaluacionResultados = ({ dataExams}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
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
    
      <TableResultExam results={dataExams}></TableResultExam>
    
    </div >
  )
}
(EvaluacionResultados as PageWithLayoutType).layout = LayoutUser;
export default EvaluacionResultados
