import PageWithLayoutType from '../types/pageWithLayout';
import MainLayout from '../layouts/mainLayout';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getSession } from 'next-auth/client';

export const getServerSideProps: GetServerSideProps = async (context) => {
  return {
    redirect: {
      destination: '/login',
      permanent: false,
    },
  }
}

const Home: React.FunctionComponent = ({ levelData, origin }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  return (
    <div></div>
  )
}

(Home as PageWithLayoutType).layout = MainLayout;

export default Home;
