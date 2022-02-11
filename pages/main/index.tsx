import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import { ChevronLeftIcon, ChevronRightIcon, PhoneIcon, LocationMarkerIcon, UserIcon, LockClosedIcon, ChevronDownIcon, LightningBoltIcon, MenuIcon } from '@heroicons/react/solid';
import axios from 'axios';
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import Link from 'next/link';
import { useRouter } from 'next/router'; import { getSession, useSession } from "next-auth/client"
import Footer from 'components/Footer';
import AdminTopBanner from 'components/AdminTopBanner';
import { Menu } from '@headlessui/react';
import { LevelEstructure, FilesStructure, ImagesEstructure } from 'types/UsefullTypes'
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getMainLevelData } from '../../api/FetchData/rest/LevelsFetch'
import Bullets from 'components/files/Bullets';
import TopBanner from 'components/TopBanner';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);
  if (session) {
    const resLevel = await getMainLevelData(session.accessToken);
    const payloadLevel = await resLevel.data;
    const data = payloadLevel.data[0];

    return { props: { data, source: 0, session } }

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


function MyLink(props: any) {
  let { href, children, ...rest } = props
  return (
    <Link href={href}>
      <a {...rest}>{children}</a>
    </Link>
  )
}

const Main: React.FunctionComponent = ({ data }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const router = useRouter();
  const [session, loading] = useSession();
  const [levelData, setLevelData] = useState<LevelEstructure>(data)

  const [numImage, setNumImage] = useState<number>(0);
  const [active, setActive] = useState<boolean>(true);
  const refHeight = React.useRef<HTMLDivElement>(null);

  const changeImage = (move: number) => {
    setNumImage(move);
  }
  const changeImageRight = () => {
    if (numImage + 1 > levelData?.images.length - 1) {
      setNumImage(0);
    }
    else {
      setNumImage(numImage + 1);
    }
  }
  const changeImageLeft = () => {
    if (numImage - 1 < 0) {
      setNumImage(levelData?.images.length - 1);
    }
    else {
      setNumImage(numImage - 1);
    }
  }


  useEffect(() => {
    if (!session) {
      if (!loading) {
        router.push('/login');
      }
    }
  }, [loading])

  if (typeof window !== "undefined" && loading) return null;

  return (
    <div>
      <Head>
        <title>Antapaccay - Página Principal</title>
        <meta name="description" content="Página principal" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main>
        <div className="fixed">
          {
            levelData?.images.length > 0 && levelData?.images.map((elem: ImagesEstructure, index: number) => {
              if (index == numImage) {
                return (
                  <div key={index} className={"relative w-screen h-screen transition-all ease-in-out duration-1000 transform translate-x-0 slide"}>
                    <Image src={elem.url} alt="Logo" layout="fill" objectFit="cover" />
                  </div>
                );
              }
              return (
                <div key={index} className="relative inset-x-0 bottom-0 flex w-0 transition-all ease-in-out duration-1000 transform translate-x-full slide">
                  <Image src={elem.url} alt="Logo" layout="fill" objectFit="cover" />
                </div>
              );
            })
          }
        </div>
        {/* body */}
        <div className="absolute flex flex-col order-1 min-w-full lg:min-h-screen">
          {/* Header Menu */}
          <TopBanner />
          <div className="flex flex-col-reverse flex-1 order-1 w-auto min-w-full lg:flex-row">

            {/* Primera Columna  */}
            <div className="flex flex-col justify-end flex-1 min-h-full bg-opacity-10">
              {/* Seccion Intemedia */}
              <section className="container flex flex-1 h-full px-8 py-8 ml-auto bg-white bg-opacity-80">
                <div className="flex flex-col flex-grow h-full">
                  <div className="w-full h-auto">
                    <p className="px-3 py-2 text-base font-semibold text-ant-orange-400">Menu Interactivo</p>
                    <p className="px-3 py-1 font-sans text-2xl font-bold text-ant-blue-400 lg:text-4xl">Menu Principal</p>
                  </div>
                  <Bullets files={levelData?.files} />
                </div>
              </section>
              {/* Seccion Final */}
              <Footer />
            </div>
            {/* Segunda Columna */}
            <div className="flex flex-col justify-between flex-1" ref={refHeight}>
              <div className="flex flex-row justify-end min-w-full">
                <div>
                  <div className="flex flex-col h-auto max-w-full py-2 pl-5 text-white bg-gray-500 md:py-5 pr-14 space-y-2 md:space-y-6 bg-opacity-50">
                    <p className="flex justify-end text-2xl font-bold lg:text-5xl ">
                      ANTAPACCAY
                    </p>
                    <p className="flex justify-end text-xl font-normal lg:text-4xl ">
                      Infraestructura Complementaria
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-row items-center justify-end flex-1 min-w-full py-2">
                <div className={`${active ? 'md:w-2/3' : 'md:w-full mx-8'} flex flex-col w-2/3 text-white bg-colorcard2 md:w-2/6 p-7 bg-opacity-60 space-y-6`}>
                  <p className="pb-4 text-lg font-semibold border-b-4 lg:text-2xl">Planta Concentradora</p>
                    <div className="flex-1">
                      <div className={`${active ? 'line-clamp overflow-hidden' : 'max-h-36 lg:max-h-72 overflow-auto'}   text-sm lg:text-lg`}>
                        La planta concentradora de Antapaccay se encuentra ubicada en la provincia cusqueña de Espinar a 4,100 m.s.n.m. cuyo concentrado de cobre es transportado casi 400 km hasta llegar al puerto de Matarani, en la costa de Arequipa. Compañía Minera Antapaccay es una de las empresas mineras más modernas del Perú. Las operaciones iniciaron en el año 2012 para dar continuidad a la operación minera en la zona, dado que la mina Tintaya inició un proceso de cierre desde este mismo año. La planta concentradora recibe el mineral procedente de mina (mineral ROM), para reducirlo y concentrarlo, a fin de obtener un producto final comercializable, llamado “Concentrado”.
                        <br/>
                        En el presente Manual Interactivo de Operación de Minera Antapaccay, se incluye el desarrollo descriptivo y técnico de los procesos, equipos, instrumentación y operaciones de las áreas de: Chancado y Transporte de Mineral Grueso, Molienda, Chancado Pebbles, Flotación y Remolienda, Espesamiento de Concentrado, Filtrado y Despacho de Concentrado, Relaves y Recuperación de Agua y Reactivos.
                      </div>
                    </div>
                <div className="flex justify-center">
                    <button
                      onMouseDown={() => setActive(!active)}
                      className="px-4 py-1 text-base text-white border-2 border-solid lg:border-4 border-colorcard2 lg:text-lg rounded-3xl lg:px-6 lg:py-2"
                    >
                      {active ? 'Ver mas' : 'Ver menos'}
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-end min-w-full ">
                <div className="flex flex-row justify-center min-w-full pt-4 pb-1 lg:hidden">
                  <div className="space-x-4">
                    {
                      levelData?.images.map((elem: ImagesEstructure, index: number) => {
                        if (index == numImage) {
                          return (
                            <button className="w-3 h-3 bg-yellow-500 border-2 border-yellow-500 rounded-full" onClick={() => changeImage(index)}>
                            </button>
                          );
                        }
                        return (
                          <button className="w-3 h-3 border-2 border-yellow-500 rounded-full bg-yellow-0" onClick={() => changeImage(index)}>
                          </button>
                        );
                      })
                    }
                  </div>
                </div>
                <div className="flex flex-row items-center justify-between px-20 py-1 lg:py-8">
                  <button className="flex items-center justify-start w-10 h-10 bg-yellow-500 rounded-full lg:h-14 lg:w-14 bg-opacity-60" onClick={changeImageLeft}>
                    <ChevronLeftIcon className="w-full h-full text-white" />
                  </button>
                  <div className="hidden space-x-4 lg:flex">
                    {
                      levelData?.images.map((elem: ImagesEstructure, index: number) => {
                        if (index == numImage) {
                          return (
                            <button className="w-4 h-4 bg-yellow-500 border-2 border-yellow-500 rounded-full" onClick={() => changeImage(index)}>
                            </button>
                          );
                        }
                        return (
                          <button className="w-4 h-4 border-2 border-yellow-500 rounded-full bg-yellow-0" onClick={() => changeImage(index)}>
                          </button>
                        );
                      })
                    }
                  </div>
                  <button className="flex items-center justify-center w-10 h-10 bg-yellow-500 rounded-full lg:h-14 lg:w-14 bg-opacity-60" onClick={changeImageRight}>
                    <ChevronRightIcon className="w-full h-full text-white" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

(Main as PageWithLayoutType).layout = MainLayout;

export default Main;

