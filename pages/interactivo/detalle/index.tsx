import PageWithLayoutType from '../../../types/pageWithLayout';
import MainLayout from '../../../layouts/mainLayout';
import Head from 'next/head';
import Image from 'next/image'
import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { ChevronLeftIcon } from '@heroicons/react/solid';
import PDFViewer from "../../../components/PDFViewer";
import TopBanner from 'components/TopBanner';
import Footer from 'components/Footer';
import { useEffect } from 'react';
import { getSession, useSession } from 'next-auth/client';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getBreadCrumByFileID, getFilesById, getFilesByIdRecursisve } from 'api/FetchData/rest/FilesFetch';
import { BreadcrumbStructure, FileRecursiveStructure, FilesStructure } from 'types/UsefullTypes';
import SidebarNav from 'components/navigation/SidebarNav';
import DocumentRow from 'components/DocumentRow';
import { getEquipoInteractivoById, getEquiposInteractivos } from 'api/FetchData/rest/InteractivosFetch';
import Link from 'next/link';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const equipoID = context.query.equipo_id;
  const session = await getSession(context);
  if (session) {
    const res = await getFilesById(queryID, session.accessToken);
    const data = await res.data;
    const dataFile = data.data[0];

    const response = await getBreadCrumByFileID(queryID, session.accessToken);
    const bread = await response.data;

    const responseData = await getEquipoInteractivoById(equipoID, session.accessToken);
    const equipo = responseData.data;
    return {
      props: { session, dataFile, origin: { from: 2, id: queryID }, breadcrum: bread.data, equipo: equipo.data }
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

const Detalle: React.FunctionComponent = ({ dataFile, origin, breadcrum, equipo }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const router = useRouter();
  const [session, loading] = useSession();
  //Check Type
  let type = false;
  dataFile?.files.forEach((element: FilesStructure) => {
    if (element.documentType == 3) {
      type = true
      return;
    }
  });


  const [fileFolder, setFileFolder] = useState<FileRecursiveStructure>(dataFile);
  const [bread, setBread] = useState<BreadcrumbStructure[]>(breadcrum);

  const IMAGEN_DAFULT = "http://localhost:3000/_next/image?url=https%3A%2F%2Fservices-mlpinco.manualinteractivo.com%2Fapi%2Fstorage%3Fpath%3DlevelImagenes%2F84%2Fz5lMXXIOZk1636547784.jpeg&w=1080&q=75";

  console.log(equipo);
  //React Reendering
  useEffect(() => {
    if (!session) {
      if (!loading) {
        router.push('/login');
      }
    }
    setFileFolder(dataFile)
  }, [loading, dataFile])

  if (typeof window !== "undefined" && loading) return null;

  return (
    <div>


      <Head>
        <title>Main</title>
        <meta name="description" content="Login de la aplicacion" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <SidebarNav session={session} origin={origin} bread={breadcrum} />
      <main className="bg-center bg-no-repeat bg-cover bg-fondo-login">

        <div className="flex flex-col justify-end flex-1 min-h-screen bg-white bg-opacity-80">

          <TopBanner />
          <section className="container flex-1 h-0 px-8 py-8 mx-auto bg-white bg-opacity-80">
            <div className="flex flex-col flex-grow min-h-full space-y-3">
              <div className="flex ">
                <button className="w-auto px-3 bg-white border-2 border-black rounded-lg bg-opacity-70" onClick={() => { router.back() }}>
                  <div className="flex items-center">
                    <ChevronLeftIcon className="w-auto h-6 m-0 -ml-2 text-black" />
                    <p className="text-black">Atras</p>
                  </div>
                </button>
              </div>
              {
                type ? (
                  <div>
                    <div className="w-full h-auto p-3 rounded-lg bg-colorbottom2 bg-opacity-40 space-y-2">
                      <p className="px-3 text-base font-semibold text-green-500">
                        {
                          bread.map((step: BreadcrumbStructure, index: number) => {
                            if (index == 0) {
                              return (
                                <span><i className="pi pi-home" />INCO</span>
                              )
                            } else {
                              return (
                                <span><i className="pi pi-chevron-right" />{step.name}</span>
                              )
                            }
                          })
                        }
                        <span><i className="pi pi-chevron-right" />{dataFile.name}</span>
                      </p>
                      <p className="px-3 font-sans text-3xl font-bold text-green-600">{fileFolder.name} </p>
                    </div><div className='border-2 border-gray-400 shadow-md p-5 rounded-lg flex flex-col  space-y-5'>

                      {
                        fileFolder.files.map((sfile: FilesStructure) => {
                          if (sfile.documentType == 3)
                            return (
                              <>
                                <div className='flex p-3 hover:scale-102 transition transform duration-200 cursor-pointer hover:bg-gray-200'
                                  onClick={() => { router.push({ pathname: '/video', query: { id: sfile.id } }) }}>
                                  <div className='relative w-1/3 h-64'>
                                    {sfile.cover_url ?
                                      <Image src={sfile.cover_url} layout='fill' /> :
                                      <Image src="/banner/banner8.jpg" layout='fill' />
                                    }
                                    <div className='absolute bottom-2 right-2 text-white'>{"Multimedia"}</div>
                                  </div>
                                  <div className='text-4xl text-yellow-500 font-semibold w-2/3'>{sfile.description}</div>
                                </div>
                                <div className='space-x-5 border-b-2 border-gray-200 w-full h-2'></div>
                              </>
                            )
                        })
                      }
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="w-full h-auto p-3 rounded-lg bg-colorbottom2 bg-opacity-40 space-y-2">
                      <p className="px-3 text-base font-semibold text-green-500">
                        {
                          bread.map((step: BreadcrumbStructure, index: number) => {
                            if (index == 0) {
                              return (
                                <span><i className="pi pi-home" />INCO</span>
                              )
                            } else {
                              return (
                                <span><i className="pi pi-chevron-right" />{step.name}</span>
                              )
                            }
                          })
                        }
                        <span><i className="pi pi-chevron-right" />{dataFile.name}</span>
                      </p>
                      <p className="px-3 font-sans text-2xl font-bold text-green-600"> {equipo.name} </p>
                    </div>

                    <div className="flex-1 mt-5">
                      <div className="flex flex-wrap justify-center flex-1 px-4 pt-4">
                        <div className="mx-3">
                        <Link href={{
                          pathname: "/interactivo/video",
                          query: { id: origin.id, equipo_id:equipo.id }
                        }}>
                          <button className="">
                            <div className="flex flex-col w-60 h-64 my-4 rounded-lg shadow-2xl  lg:w-80 lg:h-96  text-cyan-600 hover:text-yellow-500 transform hover:scale-105 duration-100 ">
                              <div className='h-4/5'>
                                <img className="relative flex items-center justify-center flex-1 w-full h-full " src={equipo.video_imagen ? equipo.video_imagen : IMAGEN_DAFULT}></img>
                              </div>
                              <div className="px-2 flex flex-col items-center justify-center flex-1 w-full h-full">

                                <p className=" font-semibold flex items-center justify-center text-center text-xl">
                                <span className="icon-funcionamiento icono mx-1"></span>
                                FUNCIONAMIENTO
                                </p>
                              </div>
                            </div>
                          </button>
                          </Link>
                        </div>
                        <div className="mx-3">
                          
                          <button className="">
                            <div className="flex flex-col w-60 h-64 my-4 rounded-lg shadow-2xl  lg:w-80 lg:h-96  text-cyan-600 hover:text-yellow-500 transform hover:scale-105 duration-100 ">
                              <div className='h-4/5'>
                                <img className="relative flex items-center justify-center flex-1 w-full h-full " src={equipo.main ? equipo.main : IMAGEN_DAFULT}></img>
                              </div>
                              <div className="px-2 flex flex-col items-center justify-center flex-1 w-full h-full">
                          
                                <p className=" font-semibold flex items-center justify-center text-center text-xl" >
                                <span className="icon-partes icono mx-1"></span>
                                  PARTES
                                </p>
                              </div>
                            </div>
                          </button>
                        </div>
                      </div>
                    </div>


                  </div>
                )
              }

            </div>
          </section>
          <Footer />
        </div>
      </main>
    </div>
  )

}

(Detalle as PageWithLayoutType).layout = MainLayout;
export default Detalle;
