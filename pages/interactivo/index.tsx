import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import Head from 'next/head';
import Image from 'next/image'
import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { ChevronLeftIcon } from '@heroicons/react/solid';
import TopBanner from 'components/TopBanner';
import Footer from 'components/Footer';
import { useEffect } from 'react';

import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getBreadCrumByFileID, getFilesById, getFilesByIdRecursisve } from 'api/FetchData/rest/FilesFetch';
import { BreadcrumbStructure, FileRecursiveStructure, FilesStructure } from 'types/UsefullTypes';
import SidebarNav from 'components/navigation/SidebarNav';
import { getEquiposInteractivos } from 'api/FetchData/rest/InteractivosFetch';
import Link from 'next/link';
import BreadManual from 'components/elements/common/BreadManual';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import useCustomSession from 'hooks/useCustomSession';
import { getMainLevelData } from 'api/FetchData/rest/LevelsFetch';
export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const session = await getServerSession(context, authOptions);
  if (session) {
    
    const getFilesBy =  getFilesById(queryID, session.accessToken);
    const getBread = getBreadCrumByFileID(queryID, session.accessToken);
    const getEquipos = getEquiposInteractivos(queryID, session.accessToken);
    const getMainLevel =  getMainLevelData(session.accessToken);

    const [res, response, responseData, resMain] = await Promise.all([getFilesBy, getBread, getEquipos, getMainLevel]);
   
    const dataFile = res.data.data[0];
    const bread = response.data;
    const equipos = responseData.data;
    const dataLevelsMain = resMain.data.data[0];

    return {
      props: { session, dataFile, origin: { from: 2, id: queryID }, breadcrum: bread.data, equiposData: equipos.data, dataLevelsMain }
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

const Interactivo: React.FunctionComponent = ({ dataFile, origin, breadcrum, equiposData, dataLevelsMain }: InferGetServerSidePropsType<typeof getServerSideProps>) => {

  const { session, router } = useCustomSession("/login");
  const [equipos, setEquipos] = useState<any>(equiposData);
  const [reload, setReload] = useState(false);
  const setReloadAtChange = () => {
    setReload(!reload);
  };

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
  const IMAGEN_DAFULT = "/banner/3dModel.png";
  const activarGift = (idEquipo: any) => {
    let data = equipos.map((equipo: any) => {
      equipo.state_gift = false;
      if (equipo.id == idEquipo) {
        equipo.state_gift = true;
      }
      return equipo;
    })
    setEquipos(data);
  }

  const desactivarGift = (idEquipo: any) => {
    let data = equipos.map((equipo: any) => {
      equipo.state_gift = false;
      return equipo;
    })
    setEquipos(data);
  }

  //React Reendering
  useEffect(() => {
    setEquipos(equiposData);
    setBread(breadcrum);
    setReloadAtChange();
  }, [dataFile, equiposData, breadcrum])



  return (
    <div>


      <Head>
        <title>Main</title>
        <meta name="description" content="Login de la aplicacion" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <SidebarNav session={session} origin={origin} reload={reload} />
      <main className="bg-center bg-no-repeat bg-cover bg-fondo-login">

        <div className="flex flex-col justify-end flex-1 min-h-screen bg-white bg-opacity-80">

          <TopBanner dataLevelsMain={dataLevelsMain}/>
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

              <div>
                <div className="w-full h-auto p-3 rounded-lg bg-colorbottom2 bg-opacity-40 space-y-2">
                  <BreadManual bread={bread}></BreadManual>
                  <p className="px-3 font-sans text-3xl font-bold text-green-600">{fileFolder.name} </p>
                </div>

                <div className="flex-1 mt-5">
                  <div className="flex flex-wrap justify-center flex-1 px-4 pt-4">

                    {equipos.map((item: any) => {
                      if (item.url_iteractivo) {
                        return (
                          (
                            <Link href={{
                              pathname: "/interactivo/detalle",
                              query: { id: origin.id, equipo_id: item.id }
                            }}>
                              <div className="mx-3" onMouseEnter={() => activarGift(item.id)}
                                onMouseLeave={() => desactivarGift(item.id)} >
                                <button className="">
                                  <div className="flex flex-col w-44 h-48 my-4 rounded-lg shadow-2xl  lg:w-56 lg:h-60 bg-display-gray-solid hover:bg-display-orange-light transform hover:scale-105 duration-500 ">
                                    <div className='h-4/5'>

                                      <img
                                        alt=""
                                        className={`relative flex items-center justify-center flex-1 w-full h-full  ${item.state_gift ? 'hidden' : ''}`}
                                        src={item.cover ? item.cover : IMAGEN_DAFULT}
                                        style={{objectFit:"contain"}} 
                                      />
                                      <img className={`relative flex items-center justify-center flex-1 w-full h-full  ${item.state_gift ? '' : 'hidden'}`}
                                        src={item.gift ? item.gift : IMAGEN_DAFULT}
                                        style={{objectFit:"contain"}} 
                                        >
                                      </img>
                                    </div>
                                    <div className="px-2 flex flex-col items-center justify-center flex-1 w-full h-full">

                                      <p className="text-xs font-semibold text-center text-white">
                                        {item.name}
                                      </p>

                                    </div>
                                  </div>
                                </button>
                              </div>
                            </Link>
                          )
                        )

                      }
                    })}
                  </div>
                </div>
              </div>

            </div>
          </section>
          <Footer />
        </div>
      </main>
    </div>
  )

}

(Interactivo as PageWithLayoutType).layout = MainLayout;
export default Interactivo;
