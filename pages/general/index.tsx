import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { ChevronLeftIcon } from '@heroicons/react/solid';
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import axios from 'axios';
import Link from 'next/link';
import TopBanner from 'components/TopBanner';
import Footer from 'components/Footer';
import { getSession, useSession } from 'next-auth/client';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getLevelById } from 'api/FetchData/rest/LevelsFetch';
import { LevelEstructure } from 'types/UsefullTypes';
import SidebarNav from 'components/navigation/SidebarNav';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const session = await getSession(context);
  if (session && queryID) {
    const res = await getLevelById(queryID, session.accessToken);
    const data = await res.data;
    return {
      props: {
        levelData: data.data[0],
        session,
        origin: { from: 1, id: queryID }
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

const General: React.FunctionComponent = ({ levelData, origin }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const router = useRouter();
  const [session, loading] = useSession();
  const [data, setData] = useState<LevelEstructure>(levelData)

  const TIPO_INTERACTIVO = 10;

  useEffect(() => {
    if (!session) {
      if (!loading) {
        router.push('/login');
      }
    }
    setData(levelData);
  }, [loading, session, levelData])


  if (typeof window !== "undefined" && loading) return null;
  return (
    <div>
      <Head>
        <title>Main</title>
        <meta name="description" content="Login de la aplicacion" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <SidebarNav session={session} origin={origin} />
      <main>
        {/* body */}
        <div className="flex flex-col justify-end flex-1 min-h-screen bg-white">
          {/* Header Menu */}
          <div className="flex flex-col h-auto bg-center bg-no-repeat bg-cover" style={{ backgroundImage: `url(${data.images.length > 0 && data.images[0].url})` }}>
            <TopBanner ></TopBanner>
            <div className="flex mt-4 ml-8">
              <button className="w-auto px-3 bg-white border-2 border-black rounded-lg bg-opacity-70" onClick={() => { router.back() }}>
                <div className="flex items-center">
                  <ChevronLeftIcon className="w-auto h-6 m-0 -ml-2 text-black" />
                  <p className="text-black">Atras</p>
                </div>
              </button>
            </div>
            <div className="flex items-center justify-center h-full">
              <p className="w-1/2 py-56 text-4xl font-semibold text-center text-white uppercase">
                {data.name} <br></br>
                {data.description}
              </p>
            </div>
          </div>
          {/* Seccion Intemedia */}
          <section className="container h-full px-8 py-8 mx-auto bg-white bg-opacity-80">
            <div className="flex flex-col flex-grow max-h-full min-h-full space-y-3">
              <div className="w-full h-auto p-3 bg-blue-200 rounded-lg bg-opacity-40 space-y-2">
                <p className="px-3 font-sans text-3xl font-bold text-center text-yellow-500 uppercase"> Información General</p>
              </div>
              <div className="flex-1 h-0 overflow-y-auto ">
                <div className="flex flex-wrap justify-center flex-1 px-4 pt-4 border border-gray-200 rounded-lg shadow-xl">
                  {
                    data?.files?.map((elem: any) => {
                      return (
                        <Link href={{
                          pathname: elem.documentType == TIPO_INTERACTIVO?"/interactivo":  "/document",
                          query: { id: elem.id }
                        }}>
                          <button>
                            <div className="flex flex-col w-32 h-48 mx-px my-4 rounded-lg shadow-2xl bg-colorcard1 lg:w-44 lg:h-60 hover:bg-colorcardactivate1 transform hover:scale-105 duration-500 ">
                              <div className="relative flex items-center justify-center flex-1 w-full h-full ">
                                {
                                  elem.icon_url ?
                                    (<Image src={elem.icon_url} alt="Logo" layout="fill" objectFit="contain" />) :
                                    (<Image src="/icon-temp/16.png" alt="Logo" layout="fill" objectFit="contain" />)
                                }
                              </div>
                              <div className="flex flex-col items-center justify-center flex-1 w-full h-full">
                                <div className="flex items-center justify-center h-1/5 ">
                                  <p className="text-base font-semibold text-center text-white">
                                    {elem.name}
                                  </p>
                                </div>
                                <div className="items-center justify-center hidden px-4 py-2 h-4/5">
                                  <p className="items-center text-xs text-center text-white align-middle">
                                    {elem.description}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </button>
                        </Link>

                      );
                    })
                  }
                </div>
              </div>
            </div>
          </section>
          {/* Seccion Final */}
          <Footer ></Footer>
        </div>
      </main>
    </div>
  )
}


(General as PageWithLayoutType).layout = MainLayout;

export default General;
