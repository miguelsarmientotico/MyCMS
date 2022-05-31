import Layout from 'components/evaluations/layouts/Layout';
import React from 'react'
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getExamsAll} from 'api/FetchData/evaluations/ExamsService';
import PageWithLayoutType from 'types/pageWithLayout';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import useCustomSession from 'hooks/useCustomSession';
import TableExam from 'components/evaluations/admin/examManager/tableExam';
import { hasPermissionRole, redirectError403 } from 'api/Utils/UtilPermissions';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);

  const getPropsData = async (session: any) => {
    const res = await getExamsAll(session.accessToken);
    const payload = await res.data;
    return {
      props: {
        examsData: payload.data
      }
    }
  }
  if (session) {
    let pathname = context.resolvedUrl;
    if (hasPermissionRole(pathname, session.rol)) {
      return getPropsData(session);
    } else {
      return redirectError403();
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


const ExamManager = ({ examsData }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const { session, router } = useCustomSession("/login");
 

  return (
    <div className="max-w-6xl mx-auto">

      <div className="grid grid-flow-col justify-items-end mb-1">
        <div className="justify-self-start">
          <div className="font-bold text-2xl text-mainfontcolor mb-5">
            Exámenes
          </div>
        </div>
          
      </div>
     
      <TableExam exams={examsData}></TableExam>

    </div >
  )
}

(ExamManager as PageWithLayoutType).layout = Layout;
export default ExamManager
