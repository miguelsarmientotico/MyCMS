import PageWithLayoutType from '../../../types/pageWithLayout';
import MainLayout from '../../../layouts/mainLayout';
import Head from 'next/head';
import React, { useRef, useState } from 'react';
import { ChevronLeftIcon } from '@heroicons/react/solid';
import TopBanner from 'components/TopBanner';
import Footer from 'components/Footer';
import { useEffect } from 'react';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getBreadCrumByFileID, getFilesById, getFilesByIdRecursisve } from 'api/FetchData/rest/FilesFetch';
import { BreadcrumbStructure, FileRecursiveStructure, FilesStructure } from 'types/UsefullTypes';
import SidebarNav from 'components/navigation/SidebarNav';
import { getEquipoAndDetailsFiles, getEquipoInteractivoById, getEquiposInteractivos } from 'api/FetchData/rest/InteractivosFetch';
import Link from 'next/link';
import BreadManual from 'components/elements/common/BreadManual';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import useCustomSession from 'hooks/useCustomSession';
import { getMainLevelData } from 'api/FetchData/rest/LevelsFetch';
import MenuOverlay from 'components/interactivo/MenuOverlay';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const equipoID = context.query.equipo_id;
  const session = await getServerSession(context, authOptions);
  if (session) {

    const getFilesBy = getFilesById(queryID, session.accessToken);
    const getBread = getBreadCrumByFileID(queryID, session.accessToken);
    const getEquiposBy = getEquipoInteractivoById(equipoID, session.accessToken);
    const getMainLevel = getMainLevelData(session.accessToken);
    const getFilesEquipment = getEquipoAndDetailsFiles(equipoID, session.accessToken);
    const [res, response, responseData, resMain, files] = await Promise.all([getFilesBy, getBread, getEquiposBy, getMainLevel, getFilesEquipment]);

    const dataFile = res.data.data[0];
    const bread = response.data;
    const equipo = responseData.data;
    const dataLevelsMain = resMain.data.data[0];


    return {
      props: {
        session, dataFile, origin: { from: 2, id: queryID },
        breadcrum: bread.data, equipo: equipo.data, dataLevelsMain, files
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

const Detalle: React.FunctionComponent = ({ dataFile, origin, breadcrum, equipo, dataLevelsMain, files }: InferGetServerSidePropsType<typeof getServerSideProps>) => {

  const { session, router } = useCustomSession("/login");


  const [fileFolder, setFileFolder] = useState<FileRecursiveStructure>(dataFile);
  const [bread, setBread] = useState<BreadcrumbStructure[]>(breadcrum);

  const IMAGEN_DAFULT = "/banner/3dModel.png";
  const IMAGEN_DAFULT_VIDEO = "/img/generalvideoinco.jpg";
  const op = useRef<any>();

  //React Reendering
  useEffect(() => {
    setFileFolder(dataFile)
  }, [dataFile])

  return (
    <div>
      <Head>
        <title>Main</title>
        <meta name="description" content="Despieces" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <SidebarNav session={session} origin={origin} bread={breadcrum} />
      <main className="bg-center bg-no-repeat bg-cover bg-fondo-login">

        <div className="flex flex-col justify-end flex-1 min-h-screen bg-white bg-opacity-80">

          <TopBanner dataLevelsMain={dataLevelsMain} />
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
                <div>
                  <div className="w-full h-auto p-3 rounded-lg bg-colorbottom2 bg-opacity-40 space-y-2">
                    <BreadManual bread={bread}></BreadManual>
                    
                    <MenuOverlay refer={op} files={files} />

                    <div>
                      <span className='px-3 font-sans text-2xl font-bold text-green-600'>{equipo.name} </span>
                     
                      <span  className="flex items-center float float-right justify-center px-3  h-9 space-x-1">
                        
                      <i className='pi pi-folder-open mx-2 p-3 border border-green-800 hover:bg-green-200 rounded-full cursor-pointer'
                      onClick={(e) => { op.current.toggle(e) }} />
                     </span>
                    </div>


                  </div>

                  <div className="flex-1 mt-5">
                    <div className="flex flex-wrap justify-center flex-1 px-4 pt-4">
                      {
                        equipo.video ?
                          <div className="mx-3">
                            <Link href={{
                              pathname: "/interactivo/video",
                              query: { id: origin.id, equipo_id: equipo.id }
                            }}>
                              <button className="">
                                <div className="flex flex-col w-60 h-64 my-4 rounded-lg shadow-2xl  lg:w-80 lg:h-96  text-cyan-600 hover:text-yellow-500 transform hover:scale-105 duration-100 ">
                                  <div className='h-4/5'>
                                    <img className="relative flex items-center justify-center flex-1 w-full h-full" style={{ objectFit: "contain" }} src={equipo.video_imagen ? equipo.video_imagen : IMAGEN_DAFULT_VIDEO}></img>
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
                          : null
                      }
                      {
                        equipo.url_iteractivo ?
                          <div className="mx-3">
                            <div className="cursor-pointer" onClick={() => { router.push({ pathname: '/interactivo/despiece', query: { equipo_id: equipo.id } }) }}>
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
                            </div>
                          </div> : null
                      }
                    </div>
                  </div>
                </div>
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
