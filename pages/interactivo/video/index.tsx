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
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getBreadCrumByFileID, getFilesById, getFilesByIdRecursisve } from 'api/FetchData/rest/FilesFetch';
import { BreadcrumbStructure, FileRecursiveStructure, FilesStructure } from 'types/UsefullTypes';
import SidebarNav from 'components/navigation/SidebarNav';
import DocumentRow from 'components/DocumentRow';
import { getEquipoInteractivoById, getEquiposInteractivos } from 'api/FetchData/rest/InteractivosFetch';
import Link from 'next/link';
import ReactPlayer from 'react-player';
import BreadManual from 'components/elements/common/BreadManual';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import useCustomSession from 'hooks/useCustomSession';
import { getMainLevelData } from 'api/FetchData/rest/LevelsFetch';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const equipoID = context.query.equipo_id;
  const session = await getServerSession(context, authOptions);
  if (session) {
    const getFilesBy =  getFilesById(queryID, session.accessToken);
    const getBread = getBreadCrumByFileID(queryID, session.accessToken);
    const getEquiposBy = getEquipoInteractivoById(equipoID, session.accessToken);
    const getMainLevel =  getMainLevelData(session.accessToken);

    const [res, response, responseData, resMain] = await Promise.all([getFilesBy, getBread, getEquiposBy, getMainLevel]);
   
    const dataFile = res.data.data[0];
    const bread = response.data;
    const equipo = responseData.data;
    const dataLevelsMain = resMain.data.data[0];
    return {
      props: { session, dataFile, origin: { from: 2, id: queryID }, breadcrum: bread.data, equipo: equipo.data, dataLevelsMain }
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

const Detalle: React.FunctionComponent = ({ dataFile, origin, breadcrum, equipo, dataLevelsMain}: InferGetServerSidePropsType<typeof getServerSideProps>) => {

  const { session, router } = useCustomSession("/login");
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
  const VIDEO_DEFAULT = "https://services-mlpinco.manualinteractivo.com/api/storage?path=videos/file_parent_311/1639158734_videodeprueba_cut_001.mp4";
  console.log(equipo);
  //React Reendering
  useEffect(() => {

    setFileFolder(dataFile)
  }, [dataFile])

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
                  <p className="px-3 font-sans text-2xl font-bold text-green-600"> {equipo.name} </p>
                </div>

                <div className="flex-1 mt-5">
                  <div className="max-w-3xl mx-auto">
                    <div className="border-2 shadow-xl rounded-xl my mb-2 ">
                      <ReactPlayer url={equipo.video ? equipo.video : VIDEO_DEFAULT}  config={{ file: { attributes: { controlsList: 'nodownload' } } }} controls={true} width="100%" height="100%"></ReactPlayer>
                    </div>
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

(Detalle as PageWithLayoutType).layout = MainLayout;
export default Detalle;
