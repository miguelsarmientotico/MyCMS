import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { ChevronLeftIcon } from '@heroicons/react/solid';
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import TopBanner from 'components/TopBanner';
import Link from 'next/link';
import axios from 'axios';
import Footer from 'components/Footer';
import ReactPlayer from 'react-player';
import { useSession } from 'next-auth/client';

const Detail: React.FunctionComponent = () => {
  const Router = useRouter();
  const [session, loading] = useSession();
  const [filesData, setFilesData] = useState<any>([]);
  const [levelName, setLevelName] = useState<any>();
  const [levelDesc, setLevelDesc] = useState<any>();
  let reqId = Router.query.id
  useEffect(() => {
    const reqData = async (token:any) => {
      const res = await axios.get(process.env.apiURL + "/fileEspecific/" + reqId,{
        headers: {
          'Authorization': "Bearer " + token
        }
      });
      const levelData = await res.data;
      console.log(levelData);
      try {
        setFilesData(levelData.data[0].file_url);
        setLevelName(levelData.data[0].tag);
        setLevelDesc(levelData.data[0].description);
      } catch (err) {
        console.log(err);
      }
    }
    if (!session && !loading) {
      Router.push('/login');
    }
    if (session) {
      reqData(session.accessToken);
    }
  }, [reqId, session, loading])


  const changePagePrevious = () => {
    Router.back();
  };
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
          <div className="flex items-center justify-between hidden h-20 bg-white shadow-2xl lg:flex">
            <TopBanner token={session && session.accessToken} />
            <div className="flex h-full items-center justify-end mr-20 font-semibold tracking-tighter text-yellow-400 ">
              <div className="flex h-full items-center justify-start">
                <Link href="/main">
                  <button className="block h-full bg-none hover:bg-gray-500 hover:bg-opacity-25 px-6 font-semibold">
                    Menu Principal
                  </button>
                </Link>
              </div>
            </div>
          </div>
          {/* Seccion Intemedia */}
          <section className="container flex-1 h-0 px-8 py-8 mx-auto bg-white bg-opacity-80">
            <div className="flex flex-col flex-grow max-h-full min-h-full space-y-3">
              <div className="flex ">
                <button className="w-auto px-3 border-2 border-white rounded-lg" onClick={changePagePrevious}>
                  <div className="flex items-center">
                    <ChevronLeftIcon className="w-auto h-6 m-0 -ml-2 text-blue-700" />
                    <p className="text-blue-700">Atras</p>
                  </div>
                </button>
              </div>
              <div className="flex flex-grow w-full h-auto p-3 rounded-lg bg-opacity-40 space-y-2">
                <div className="flex flex-col w-5/12 min-h-full mt-28 space-y-3">
                  <p className="px-3 text-xl font-medium text-green-500">Paseo Virtual</p>
                  <p className="px-3 text-3xl font-medium text-yellow-400">{ levelName }</p> 
                  <p className="px-3 text-sm font-normal text-black"> { levelDesc } </p>
                </div>
                <div className="flex items-center justify-center w-full min-h-full border-2 shadow-xl rounded-xl">
                  <ReactPlayer url={filesData} light={filesData.cover_url} controls={true} width="100%" height="100%"></ReactPlayer>
                </div>
              </div>
            </div>
          </section>
          {/* Seccion Final */}
          <Footer token={session && session.accessToken} />
        </div>
      </main>
    </div>
  )
}

(Detail as PageWithLayoutType).layout = MainLayout;

export default Detail;
