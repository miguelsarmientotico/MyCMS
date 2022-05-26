import { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import { BreadcrumbStructure, FileRecursiveStructure, FilesStructure } from "types/UsefullTypes";
import { getBreadCrumByFileID, getFilesById } from "api/FetchData/rest/FilesFetch";
import Head from 'next/head'
import SidebarNav from "components/navigation/SidebarNav";
import TopBanner from "components/TopBanner";
import { ChevronLeftIcon } from "@heroicons/react/outline";
import Image from 'next/image'
import Footer from "components/Footer";
import BreadManual from "components/elements/common/BreadManual";
import { getServerSession } from "next-auth";
import { authOptions } from "pages/api/auth/[...nextauth]";
import useCustomSession from "hooks/useCustomSession";
import { getMainLevelData } from "api/FetchData/rest/LevelsFetch";

export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const session = await getServerSession(context, authOptions);
  if (session) {

    const getFiles = getFilesById(queryID, session.accessToken);
    const getBread = getBreadCrumByFileID(queryID, session.accessToken);
    const getMainLevel = getMainLevelData(session.accessToken);

    const [res, response, resMain] = await Promise.all([getFiles, getBread, getMainLevel]);

    const dataFile = res.data.data[0];
    const bread = response.data;
    const dataLevelsMain = resMain.data.data[0];


    return {
      props: { session, dataFile, origin: { from: 2, id: queryID }, breadcrum: bread.data, dataLevelsMain }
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

const multimedia: React.FunctionComponent = ({ dataFile, origin, breadcrum, dataLevelsMain }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const { session, router } = useCustomSession('login');
  //Data
  const [myFile, setMyFile] = useState<any>();
  const [fileFolder, setFileFolder] = useState<FileRecursiveStructure>(dataFile);
  const [bread, setBread] = useState<BreadcrumbStructure[]>(breadcrum);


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
              <div>
                <div className="w-full h-auto p-3 rounded-lg bg-colorbottom2 bg-opacity-40 space-y-2">
                  <BreadManual bread={bread}></BreadManual>
                  <p className="px-3 font-sans text-3xl font-bold text-green-600">{fileFolder.name} </p>
                </div><div className='border-2 border-gray-400 shadow-md p-5 rounded-lg flex flex-col md:space-y-1 '>

                  {
                    fileFolder.files.map((sfile: FilesStructure) => {
                      if (sfile.documentType == 3)
                        return (
                          <>
                            <div className='flex flex-row items-center md:p-5   hover:scale-102 transition transform duration-200 cursor-pointer hover:bg-gray-100' 
                              onClick={() => { router.push({ pathname: '/video/playerMultimedia', query: { id: sfile.id } }) }}>
                              <div className='relative w-1/3 h-24 md:h-48'>
                            
                                <div>
                                  {sfile.cover_url ?
                                    <Image src={sfile.cover_url} layout='fill' /> :
                                    <Image src="/img/generalvideoinco.jpg" layout='fill' objectFit="contain" />
                                  }  
                                 
                                </div>

                              </div>
                              <div className='text-sm md:text-xl text-yellow-500 font-semibold ml-6 w-2/3'>{sfile.tag}</div>
                            </div>
                            <div className='space-x-5 border-b-2 border-gray-200 w-full h-2'></div>
                          </>
                        )
                    })
                  }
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
(multimedia as PageWithLayoutType).layout = MainLayout;
export default multimedia