import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/solid';

import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import axios from 'axios';
import Link from 'next/link';
import TopBanner from 'components/TopBanner';
import Footer from 'components/Footer';
import { useSession } from 'next-auth/client';


const Especifico: React.FunctionComponent = () => {
  const [session, loading] = useSession();
  const Router = useRouter();
  let reqId = Router.query.id;
  /**
   * filesData : Carpetas Contenedoras hijas
   * levelChild : Niveles hijos
   * generalImgLevel : Arreglo de las URL's de las Imagenes del Nivel actual
   * levelName : Nombre del Nivel actual
   * levelDesc : Descripción del Nivel actual
   */
  const [filesData, setFilesData] = useState<any[]>([]);
  const [levelChild, setLevelChild] = useState<any[]>([]);
  const [generalImgLevel, setGeneralImgLevel] = useState<any[]>([]);
  const [levelName, setLevelName] = useState<any>();
  const [levelDesc, setLevelDesc] = useState<any>();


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
    try {
      setFilesData(levelData.data[0].files);
      setLevelChild(levelData.data[0].levels);
      setGeneralImgLevel(levelData.data[0].images);
      setLevelName(levelData.data[0].name);
      setLevelDesc(levelData.data[0].description);
    } catch (err) {
      console.log(err);
    }

  }

  useEffect(() => {
    if (!session && !loading) {
      Router.push('/login');
    }
    if (session) {
      reqData(session.accessToken);
    }
  }, [reqId, session, loading])

  /**
   * Funcion para regresar a la PAGE previa
   */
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
      <main>
        {/* body */}
        <div className="flex flex-col justify-start min-h-screen bg-white">
          {/* Header Menu */}
          <div className="flex flex-col bg-center bg-no-repeat bg-black bg-opacity-80 bg-cover" style={{ backgroundImage: `url(${generalImgLevel.length > 0 && generalImgLevel[0].url})` }}>
            <div className="flex items-center justify-between hidden h-20 bg-black shadow-2xl bg-opacity-30 lg:flex ">

              <TopBanner ></TopBanner>
              <div className="flex h-full items-center justify-end mr-20 font-semibold tracking-tighter text-yellow-500 ">
                <div className="flex h-full items-center justify-start uppercase space-x-6">
                  <Link href="/main">
                    <button className="block h-full bg-none hover:bg-gray-500 hover:bg-opacity-25 px-6 font-semibold">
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
              <p className="w-1/2 py-56 text-4xl font-semibold text-center text-white">
                {levelName}<br></br>
                {levelDesc}
              </p>
            </div>
          </div>
          {/* Seccion Intemedia */}

          {/*<div className={"absolute inset-0 flex w-screen h-screen transition-all ease-in-out duration-1000 transform translate-x-0 slide"}>*/}
          <section className="container h-full px-0 py-8 mx-auto bg-white bg-opacity-80">
            <div className="flex flex-col justify-between max-h-full min-h-full">
              <div className="flex items-center justify-between py-4 -mt-44">
                <div className="left-0 bg-colorbottom1 w-14 h-14 z-90">
                  <ChevronLeftIcon className="text-white" />
                </div>
                <div className="flex flex-row items-center justify-around flex-1 w-full h-full overflow-x-auto ">
                  {
                    levelChild.map((elem: any) => {
                      return (
                        <div className="flex flex-col mx-px my-4 rounded-lg shadow-2xl shadow-inner w-72 bg-colorbottom1 h-96">
                          <div className="relative flex items-center justify-center flex-1 w-full h-full">
                            {
                              elem.images.length > 0 ?
                                (<Image src={elem.images[0].url} alt="Logo" layout="fill" objectFit="cover" />) :
                                (<Image src="/banner/banner-3.jpg" alt="Logo" layout="fill" objectFit="cover" />)
                            }
                          </div>
                          <div className="flex flex-col items-center justify-center flex-1 w-full h-full">
                            <div className="flex items-center justify-center h-1/2 ">
                              <p className="text-xl font-semibold text-center text-white uppercase">
                                {elem.name}
                              </p>
                            </div>
                            <div className="flex items-center justify-center px-4 py-2 h-1/2">
                              <Link href={{
                                pathname: '/general',
                                query: { id: elem.id }
                              }}>
                                <button className="px-8 py-4 text-sm font-medium text-black bg-white rounded-full">
                                  Entrar
                                </button>
                              </Link>
                            </div>
                          </div>
                        </div>
                      )
                    })
                  }
                </div>
                <div className="right-0 bg-colorbottom1 w-14 h-14 z-90">
                  <ChevronRightIcon className="text-white" />
                </div>
              </div>
              <div className="w-full h-auto p-3 mt-32 rounded-lg bg-e-200 bg-opacity-40 space-y-2">
                <p className="px-3 font-sans text-3xl font-bold text-center text-yellow-500 uppercase"> Información General</p>
              </div>
              <div className="flex flex-wrap justify-center flex-1 px-4 pt-4 border border-gray-200 rounded-lg shadow-xl">
                {
                  filesData.map(
                    (elem: any) => {
                      return (
                        <Link href={{
                          pathname: "/document",
                          query: { id: elem.id }
                        }}>
                          <button className="flex flex-col mx-px my-4 rounded-lg shadow-2xl shadow-inner z-90 bg-colorcard1 hover:bg-colorcardactivate1 transform hover:scale-105 w-44 h-60 duration-500 hover:z-100">
                            <div className="relative flex items-center justify-center flex-1 w-full h-full ">
                              {
                                elem.icon_url ?
                                  (<Image src={elem.icon_url} alt="Logo" layout="fill" objectFit="contain" className="" />) :
                                  (<Image src="/icon-temp/16.png" alt="Logo" layout="fill" objectFit="contain" className="" />)
                              }
                            </div>
                            <div className="flex flex-col items-center justify-center flex-1 w-full h-full">
                              <div className="flex items-center justify-center pb-6 h-1/5">
                                <p className="text-xl font-semibold text-center text-white">
                                  {elem.name}
                                </p>
                              </div>
                              <div className="flex items-center justify-center hidden px-4 py-2 h-4/5">
                                <p className="items-center text-xs text-center text-white align-middle">
                                  {elem.description}
                                </p>
                              </div>
                            </div>
                          </button>
                        </Link>
                      )
                    }
                  )
                }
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


(Especifico as PageWithLayoutType).layout = MainLayout;

export default Especifico;
