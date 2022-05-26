import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import { ChevronLeftIcon } from '@heroicons/react/solid';
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import TopBanner from 'components/TopBanner';
import Footer from 'components/Footer';
import ReactPlayer from 'react-player';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getFilesById } from 'api/FetchData/rest/FilesFetch';
import { FilesStructure } from 'types/UsefullTypes';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import useCustomSession from 'hooks/useCustomSession';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const session = await getServerSession(context, authOptions);
  if (session) {
    try {
      const res = await getFilesById(queryID, session.accessToken);
      const data = await res.data;
      const dataFile = data.data[0];
      return {
        props: { session, dataFile }
      }
    } catch (error) {
      return {
        redirect: {
          destination: '/main',
          permanent: false,
        },
      }
    }

  } else {
    return {
      redirect: {
        destination: `/login?origin=${context.resolvedUrl}`,
        permanent: false,
      },
    }
  }
}

const playerMultimedia: React.FunctionComponent = ({ dataFile }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const { session, router } = useCustomSession('login')

  const [file, setFile] = useState<FilesStructure>(dataFile);

  useEffect(() => {
    if (dataFile)
      setFile(file)
  }, [dataFile])

  return (
    <div>
      <Head>
        <title>Main</title>
        <meta name="description" content="Login de la aplicacion" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="bg-center bg-no-repeat bg-cover bg-fondo-login">
        {/* body */}
        <div className="flex flex-col justify-end flex-1 min-h-screen bg-white bg-opacity-80">
          {/* Header Menu */}
          <TopBanner />
          {/* Seccion Intemedia */}
          <section className="container flex-1 px-8 py-8 mx-auto bg-white bg-opacity-80">
            <div className="flex flex-col flex-grow">
              <div className="flex ">
                <button className="w-auto px-3 border-2 border-greenINCO rounded-lg" onClick={() => { router.back() }}>
                  <div className="flex items-center">
                    <ChevronLeftIcon className="w-auto h-6 m-0 -ml-2 text-greenINCO" />
                    <p className="text-greenINCO">Atras</p>
                  </div>
                </button>
              </div>
              <div className='grid md:grid-cols-12 md:gap-4 p-3'>
                <div className='md:col-span-5'>
                  <div className='flex flex-col justify-center h-full'>
                    <p className="px-3 text-xl font-bold text-greenINCO ">Multimedia</p>
                    <p className="px-3 text-sm md:text-2xl font-semibold text-yellow-inco">{file.tag}</p>
                  </div>
                </div>
                <div className='md:col-span-7'>

                  <div className="flex items-center justify-center w-full  border-2 shadow-xl rounded-xl ">
                    <ReactPlayer url={file.file_url} /*light={file.cover_url ? file.cover_url : '/banner/videoINCO.png'}*/ controls={true} width="100%" height="100%"></ReactPlayer>
                  </div>
                </div>
              </div>

            
            </div>
          </section>
          {/* Seccion Final */}
          <Footer />
        </div>
      </main>
    </div>
  )
}

(playerMultimedia as PageWithLayoutType).layout = MainLayout;

export default playerMultimedia;
