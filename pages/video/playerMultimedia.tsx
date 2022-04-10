import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { ChevronLeftIcon } from '@heroicons/react/solid';
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import TopBanner from 'components/TopBanner';
import axios from 'axios';
import Footer from 'components/Footer';
import ReactPlayer from 'react-player';
import { getSession, useSession } from 'next-auth/client';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getFilesById } from 'api/FetchData/rest/FilesFetch';
import { FilesStructure } from 'types/UsefullTypes';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const session = await getSession(context);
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
        destination: '/login',
        permanent: false,
      },
    }
  }
}

const playerMultimedia: React.FunctionComponent = ({ dataFile }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const router = useRouter();
  const [session, loading] = useSession();

  const [file, setFile] = useState<FilesStructure>(dataFile);

  useEffect(() => {
    if (dataFile)
      setFile(file)
  }, [dataFile])

  return (
    <div>
      <Head>
        <title>Antapaccay - Multimedia</title>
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
                <button className="w-auto px-3 border-2 border-ant-blue-200 rounded-lg" onClick={() => { router.back() }}>
                  <div className="flex items-center">
                    <ChevronLeftIcon className="w-auto h-6 m-0 -ml-2 text-ant-blue-200" />
                    <p className="text-ant-blue-200">Atras</p>
                  </div>
                </button>
              </div>
              <div className="flex flex-col w-full h-auto p-3 rounded-lg bg-opacity-30 lg:flex-grow lg:flex-row">
                <div className="flex flex-col w-5/12 min-h-full mt-28 space-y-3">
                  <p className="px-3 text-xl font-bold text-ant-blue-200">Multimedia</p>
                  <p className="px-3 text-3xl font-semibold text-ant-orange-100">{file.tag}</p>
                  <p className="px-3 text-sm font-normal text-black hidden"> {file.tag} </p>
                </div>
                <div className="flex items-center justify-center w-full  border-2 shadow-xl rounded-xl">
                  <ReactPlayer 
                  url={file.file_url} /*light={file.cover_url ? file.cover_url : '/banner/videoINCO.png'}*/
                  controls={true}
                  width="100%"
                  height="100%"
                  config={{ file: { 
                    attributes: {
                      controlsList: 'nodownload'
                    }
                  }}}
                  />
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
