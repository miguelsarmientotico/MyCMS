import React from 'react';
// layout for page
import MainMenu from 'components/layouts/menus/mainMenu';
import Dashboard from 'components/layouts/dashboards/DashboardInitialList';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import { getAllAreas } from 'api/FetchData/levelfile/DashboardService';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);
  
  if (session) {
    const data = await getAllAreas(session?.accessToken);
    return {
      props: { data }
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
const DashboardSection = ({ data }: InferGetServerSidePropsType<typeof getServerSideProps>)=> {
  console.log(data);
  return (
    <Dashboard data={data}/>
  );
}
DashboardSection.key=1;
DashboardSection.layout = MainMenu;

export default DashboardSection;
