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
import { useSession } from 'next-auth/client';


const General: React.FunctionComponent = () => {
  const [session, loading] = useSession();
  const Router = useRouter();

  /**
   * filesData : Carpetas Contenedoras hijas
   * generalImgLevel : Arreglo de las URL's de las Imagenes del Nivel actual
   * levelName : Nombre del Nivel actual
   * levelDesc : Descripción del Nivel actual
   */
  const [filesData, setFilesData] = useState<any[]>([]);
  const [generalImgLevel, setGeneralImgLevel] = useState<any[]>([]);
  const [levelName, setLevelName] = useState<any>();
  const [levelDesc, setLevelDesc] = useState<any>();
  let reqId = Router.query.id

  useEffect(() => {
    /**
     * Consumo de la API con el ID recabado desde la query enviada.
     * @param token Token requerido para el consumo de las API's del backend
     */
    const reqData = async (token: any) => {
      const res = await axios.get(process.env.apiURL + "/levelEspecific/" + reqId, {
        headers: {
          'Authorization': "Bearer " + token
        }
      });
      const levelData = await res.data;
      console.log(levelData);
      try {
        setFilesData(levelData.data[0].files);
        setGeneralImgLevel(levelData.data[0].images);
        setLevelName(levelData.data[0].name);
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

  const onClickOpenWindow = (href:string) => {
    window.open(href);
  }
  return (
    <div>
      <Head>
        <title>Main</title>
        <meta name="description" content="Login de la aplicacion" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main>
        {/* body */}
        <div className="flex flex-col justify-end flex-1 min-h-screen bg-white">
          {/* Header Menu */}
          <div className="flex flex-col h-auto bg-center bg-no-repeat bg-cover" style={{ backgroundImage: `url(${generalImgLevel.length > 0 && generalImgLevel[0].url})` }}>
            <div className="flex items-center justify-between hidden h-20 bg-black shadow-2xl bg-opacity-20 lg:flex ">
              <TopBanner></TopBanner>
              <div className="flex items-center justify-end h-full mr-20 font-semibold tracking-tighter text-yellow-500 ">
                <div className="flex items-center justify-start h-full uppercase space-x-6">
                  <Link href="/main">
                    <button className="block h-full px-6 font-semibold bg-none hover:bg-gray-500 hover:bg-opacity-25">
                      Menu Principal
                    </button>
                  </Link>
                </div>
              </div>
            </div>
            <div className="flex ml-8">
              <button className="w-auto px-3 border-2 border-white rounded-lg" onClick={changePagePrevious}>
                <div className="flex items-center">
                  <ChevronLeftIcon className="w-auto h-6 m-0 -ml-2 text-white" />
                  <p className="text-white">Atras</p>
                </div>
              </button>
            </div>
            <div className="flex items-center justify-center h-full">
              <p className="w-1/2 py-56 text-4xl font-semibold text-center text-white uppercase">
                {levelName} <br></br>
                {levelDesc}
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
                    filesData.map((elem: any) => {
                      return (
                        <Link href={{
                          pathname: "/document",
                          query: { id: elem.id }
                        }}>
                          <button>
                            <div className="flex flex-col mx-px my-4 rounded-lg shadow-2xl shadow-inner bg-colorcard1 w-44 h-60 hover:bg-colorcardactivate1 transform hover:scale-105 duration-500 ">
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
                                <div className="flex items-center justify-center hidden px-4 py-2 h-4/5">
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
