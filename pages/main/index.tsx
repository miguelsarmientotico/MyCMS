import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import { ChevronLeftIcon, ChevronRightIcon, PhoneIcon, LocationMarkerIcon, UserIcon, LockClosedIcon, ChevronDownIcon, LightningBoltIcon } from '@heroicons/react/solid';
import axios from 'axios';
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useSession, signOut } from "next-auth/client"


interface GeneralFile {
  id: number,
  name: string,
  icon_url: string,
  description: string,
  tag: string,
  cover_url: string,
  documentType: number,
  file_url: string,
  parent_id: number,
  level_id: number,
};
interface GeneralLevel {
  id: string,
  name: string,
  imgUrl: string,
  parent_id: number,
}

interface GeneralImageLevel {
  id: number,
  format: string,
  url: string,
  name: string,
  level_id: number
}

interface Image {
  index: number,
  src: string,
};

//URL del ENDPOINT API
const url = "https://relengapiv1.relengcorp.com/api";

//NIVEL GENERAL
const level = "6";

/**
 * @filesData Arreglo de información general de los Files que son hijos del nivel GENERAL
 * @levelChild Arreglo de información de los niveles hijos del Nivel GENERAL
 * @generalImgLevel Arreglo de las imagenes ligadas al nivel General
 */
const Main: React.FunctionComponent = () => {
  const Router = useRouter();
  const [session, loading] = useSession();
  const [filesData, setFilesData] = useState([]);
  const [levelChild, setLevelChild] = useState([]);
  const [generalImgLevel, setGeneralImgLevel] = useState([]);

  const [numImage, setNumImage] = useState<number>(0);

  const changeImage = (move: number) => {
    setNumImage(move);
  }
  const changeImageRight = () => {
    if (numImage + 1 > generalImgLevel.length - 1) {
      setNumImage(0);
    }
    else {
      setNumImage(numImage + 1);
    }
  }
  const changeImageLeft = () => {
    if (numImage - 1 < 0) {
      setNumImage(generalImgLevel.length - 1);
    }
    else {
      setNumImage(numImage - 1);
    }
  }


  useEffect(() => {
    const fetchData = async (header: any) => {
      try {

        const res = await axios.get(process.env.apiURL + "/levelEspecific/" + level, {
          headers: {
            'Authorization': "Bearer " + header
          }
        });
        const levelData = await res.data;
        setFilesData(levelData.data[0].files);
        setLevelChild(levelData.data[0].levels);
        setGeneralImgLevel(levelData.data[0].images);
      } catch (err) {
        console.log(err);
      }
    }
    if (!session && !loading) {
      Router.push('/login');
    }
    if (session) {
      fetchData(session.accessToken);
    }

  }, [session, loading])

  return (
    <div>
      <Head>
        <title>Main</title>
        <meta name="description" content="Login de la aplicacion" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main> <div className="static">
        {
          generalImgLevel.length > 0 && generalImgLevel.map((elem: GeneralImageLevel, index: number) => {
            if (index == numImage) {
              return (
                <div className={"absolute inset-0 flex w-screen h-screen transition-all ease-in-out duration-1000 transform translate-x-0 slide"}>
                  <Image src={elem.url} alt="Logo" layout="fill" objectFit="cover" />
                </div>
              );
            }
            return (
              <div className="absolute inset-0 flex w-0 h-screen transition-all ease-in-out duration-1000 transform translate-x-full slide">
                <Image src={elem.url} alt="Logo" layout="fill" objectFit="cover" />
              </div>
            );
          })
        }
      </div>
        {/* body */}
        <div className="absolute flex flex-col-reverse order-1 w-auto min-w-full lg:flex-row lg:min-h-screen">
          {/* Primera Columna  */}
          <div className="flex flex-col justify-end flex-1 min-h-full bg-opacity-10">
            {/* Header Menu */}
            <div className="flex items-center justify-between hidden h-20 bg-white shadow-2xl lg:flex">
              <div className="relative h-12 mx-3 my-2 ml-8 w-44">
                <Image src="/img/logo.png" alt="Logo" layout="fill" objectFit="cover" />
              </div>
              <div className="flex items-center justify-end h-full mr-20 font-semibold tracking-tighter text-blue-900">
                {
                  levelChild.map((level: GeneralLevel) => {
                    return (
                      <Link href={{
                        pathname: '/especifico',
                        query: { id: level.id }
                      }}>
                        <div className="flex items-center justify-start h-full px-6 hover:bg-colorbottom1 hover:bg-opacity-10">
                          <p>{level.name}</p>
                          <ChevronDownIcon className="w-5 h-5" />
                        </div>
                      </Link>
                    )
                  })
                }
              </div>
            </div>
            {/* Seccion Intemedia */}
            <section className="container flex flex-1 h-full px-8 py-8 ml-auto bg-white bg-opacity-80">
              <div className="flex flex-col flex-grow h-full">
                <div className="w-full h-auto">
                  <p className="px-3 py-2 text-base font-semibold text-yellow-600">Menu Interactivo</p>
                  <p className="px-3 py-1 font-sans text-4xl font-bold text-green-600">Menu Principal</p>
                </div>
                <div className="flex-1 w-full h-full lg:h-0 ">
                  <div className="flex flex-wrap justify-center h-full px-4 pt-12 overflow-y-auto border border-gray-200 rounded-lg shadow-xl">
                    {
                      filesData.map((file: GeneralFile) => {
                        if (file.documentType == 1 || file.documentType == 0)
                          return (
                            <Link href={{
                              pathname: "/document",
                              query: { id: file.id }
                            }}>
                              <button
                                key={file.id}
                                className="flex flex-col mx-px my-4 rounded-lg shadow-2xl shadow-inner z-90 bg-colorcard1 hover:bg-colorcardactivate1 transform hover:scale-105 w-44 h-60 duration-500 hover:z-100">
                                <div className="relative flex items-center justify-center flex-1 w-full h-full ">
                                  <Image src={file.icon_url} alt="Logo" layout="fill" objectFit="contain" className="" />
                                </div>
                                <div className="flex flex-col items-center justify-center flex-1 w-full h-full">
                                  <div className="flex items-center justify-center pb-6 h-1/5">
                                    <p className="text-xl font-semibold text-center text-white">
                                      {file.name}
                                    </p>
                                  </div>
                                  <div className="flex items-center justify-center hidden px-4 py-2 h-4/5">
                                    <p className="items-center text-xs text-center text-white align-middle">
                                      {file.description}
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
              </div>
            </section>
            {/* Seccion Final */}
            <div className="flex flex-col px-6 py-5 text-white shadow-2xl md:justify-center bg-colorbottom1 md:justify-between md:flex-row space-y-2">
              {/*
                    <div className="flex flex-col w-auto bg-red-300 justify-items-center md:justify-start md:flex-row space-x-14 space-y-2">
                  */}
              <div className="flex flex-col justify-center md:justify-start md:items-center md:flex-row space-y-2 space-x-1">
                <div className="relative w-56 mx-auto h-14">
                  <Image src="/img/logo.png" alt="Logo" layout="fill" objectFit="cover" />
                </div>
                <div className="flex flex-col justify-center px-2 ">
                  <p className="flex flex-row items-center justify-center text-xs font-semibold text-white md:justify-start md:mx-3">Informacion</p>
                  <div className="flex flex-row items-center justify-center md:justify-start">
                    <LocationMarkerIcon className="w-5 h-5 mx-3 " />
                    <p className="text-xs text-justify">Av. Apoquindo 4001, Piso 18. Los Condes, Santiago, Chile </p>
                  </div>
                  <div className="flex flex-row items-center justify-center md:justify-start">
                    <PhoneIcon className="w-5 h-5 mx-3 " />
                    <p className="text-xs text-justify">(56-2) 2798 7000</p>
                  </div>
                </div>
                {/* 
                      <div className="flex flex-col flex-1 w-full ml-0 bg-green-300 justify- md:w-52">
                      <p className="text-xs font-semibold text-center text-white md:text-left">Informacion</p>
                      <div className="flex flex-row w-full">
                      <LocationMarkerIcon className="w-8 h-full m-1 mt-0"/>
                      <p className="text-xs text-justify">Av. Apoquindo 4001, Piso 18. Los Condes, Santiago, Chile </p>
                      </div>
                      <div className="flex flex-row ">
                      <PhoneIcon className="w-4 h-full m-1 mt-0 "/>
                      <p className="text-xs ">(56-2) 2798 7000</p>
                      </div>
                      </div>
                    */}
              </div>
              <div className="flex items-center justify-center sm:justify-end">
                <button className="p-3 rounded hover:bg-green-700" onClick={() => signOut()}>
                  <div className="flex items-center">
                    <LightningBoltIcon className="h-5" />
                    <p className="text-sm font-semibold">Cerrar Sesion</p>
                  </div>
                </button>
              </div>
            </div>
          </div>
          {/* Segunda Columna */}
          <div className="flex flex-col justify-between flex-1">
            <div className="flex flex-row justify-end min-w-full">
              <div>
                <div className="flex flex-col h-auto max-w-full py-2 pl-5 text-white bg-gray-500 md:py-5 pr-14 space-y-2 md:space-y-6 bg-opacity-50">
                  <p className="flex justify-end text-xl font-bold md:text-5xl ">
                    PROYECTO INCO.
                  </p>
                  <p className="flex justify-end text-lg font-normal md:text-4xl ">
                    Infraestuctura Complementaria.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-row items-center justify-end flex-1 min-w-full py-2">
              <div className="flex flex-col w-2/3 text-white bg-colorcard2 md:w-2/6 p-7 bg-opacity-60 space-y-6">
                <p className="pb-4 text-xl font-semibold border-b-4 md:text-4xl">EPC2</p>
                <p className="flex-1 text-lg">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam
                </p>
                <div className="flex justify-center">
                  <button className="px-6 py-2 text-base text-white border-4 border-solid border-colorcard2 md:text-lg rounded-3xl">
                    Planta Concentradora
                  </button>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-end min-w-full ">
              <div className="flex flex-row items-center justify-between px-20 py-8">
                <button className="flex items-center justify-start bg-yellow-500 rounded-full h-14 w-14 bg-opacity-60" onClick={changeImageLeft}>
                  <ChevronLeftIcon className="w-full h-full text-white" />
                </button>
                <div className="space-x-4">
                  {
                    generalImgLevel.map((elem: GeneralImageLevel, index: number) => {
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
                <button className="flex items-center justify-center bg-yellow-500 rounded-full h-14 w-14 bg-opacity-60" onClick={changeImageRight}>
                  <ChevronRightIcon className="w-full h-full text-white" />
                </button>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between h-20 bg-white shadow-2xl lg:hidden">
            <div className="flex h-full items-center justify-end mr-20 font-semibold tracking-tighter text-blue-900 space-x-12">

              {
                levelChild.map((level: GeneralLevel) => {
                  return (
                    <Link href={{
                      pathname: '/especifico',
                      query: { id: level.id }
                    }}>
                      <button className="h-full">
                        <div className="flex items-center justify-start h-full px-6 hover:bg-colorbottom1 hover:bg-opacity-10">
                          <p>{level.name}</p>
                          <ChevronDownIcon className="w-5 h-5" />
                        </div>
                      </button>
                    </Link>
                  )
                })
              }
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}

(Main as PageWithLayoutType).layout = MainLayout;

export default Main;

