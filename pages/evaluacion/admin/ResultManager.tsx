import ResultDetailModal from 'components/evaluations/user/resultados/ResultDetailModal';
import Pagination from 'components/evaluations/pagination/Pagination';
import Layout from 'components/evaluations/layouts/Layout';
import { useRouter } from 'next/router';

import React, { useEffect, useState } from 'react'
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getResultExams } from 'api/FetchData/evaluations/ExamResultsService';
import PageWithLayoutType from 'types/pageWithLayout';
import DateExam from 'components/evaluations/admin/common/DateExam';
import { PAGE_SIZE } from 'types/Constantes';
import ResultDetailQuestionModal from 'components/evaluations/admin/resultManager/ResultDetailQuestionModal';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import useCustomSession from 'hooks/useCustomSession';
import TableResultManager from 'components/evaluations/admin/resultManager/tableResultManager';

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


  return (
    <div className="mt-10 max-w-6xl mx-auto">
      <div className="font-bold text-2xl text-mainfontcolor mb-5">
        Resultados de los Examenes
      </div>
      <TableResultManager results={examResults}></TableResultManager>
    </div >


  )
}
(ResultManager as PageWithLayoutType).layout = Layout;
export default ResultManager
