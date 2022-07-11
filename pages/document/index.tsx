import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import Head from 'next/head';
import React, { useState } from 'react';
import { ChevronLeftIcon } from '@heroicons/react/solid';
import PDFViewer from "../../components/PDFViewer";
import TopBanner from 'components/TopBanner';
import Footer from 'components/Footer';
import { useEffect } from 'react';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getBreadCrumByFileID, getFilesById, getFilesByIdRecursisve } from 'api/FetchData/rest/FilesFetch';
import { BreadcrumbStructure, FileRecursiveStructure, FilesStructure } from 'types/UsefullTypes';
import SidebarNav from 'components/navigation/SidebarNav';
import DocumentRow from 'components/DocumentRow';
import BreadManual from 'components/elements/common/BreadManual';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import useCustomSession from 'hooks/useCustomSession';
import { getMainLevelData } from 'api/FetchData/rest/LevelsFetch';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const session = await getServerSession(context, authOptions);
  if (session) {

    const getFilesById = getFilesByIdRecursisve(queryID, session.accessToken);
    const getBread = getBreadCrumByFileID(queryID, session.accessToken);
    const getMainLevel = getMainLevelData(session.accessToken);

    const [res, response, resMain] = await Promise.all([getFilesById, getBread, getMainLevel]);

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

const DocumentView: React.FunctionComponent = ({ dataFile, origin, breadcrum, dataLevelsMain }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const { session, router } = useCustomSession('login');
  //Check Docs
  const checkDocs = (files: any) => {
    let check = false;
    if (files) {
      for (let element of files) {
        let doc = parseInt(element.documentType)
        console.log(doc)
        if (doc >= 1 && doc < 7) {
          check = true;
          break
        }
      }
    }
    return check;
  }

  const checkDocuments = (files: any) => {
    let check = false;
    if (files) {
      for (let element of files) {
        let doc = parseInt(element.documentType)
        if (doc == 2) {
          check = true;
          break
        }
      }
    }
    return check;
  }



  //View PDF Modal
  const [openModal, setOpenModal] = useState(false);
  //Data
  const [myFile, setMyFile] = useState<any>();
  const [fileFolder, setFileFolder] = useState<FileRecursiveStructure>(dataFile);
  const [bread, setBread] = useState<BreadcrumbStructure[]>(breadcrum);
  const [origen, setOrigen] = useState(origin);

  //React Reendering
  useEffect(() => {
    setFileFolder(dataFile);
    setOrigen(origin)
  }, [dataFile])

  return (
    <div>
      {openModal && <PDFViewer closeModal={setOpenModal} fileInfo={myFile} visible={openModal} />}

      <Head>
        <title>Main</title>
        <meta name="description" content="Login de la aplicacion" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <SidebarNav session={session} origin={origen} />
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
                </div>

                {
                  checkDocs(fileFolder.files) &&
                  <div className="flex-1">
                    <div className="shadow overflow-hidden border border-gray-200 rounded-lg">

                      {
                        checkDocuments(fileFolder.files) && <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-5/12" >
                                Nombre
                              </th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-4/12" >
                                Código INCO
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {
                              fileFolder?.files.map((file: FilesStructure) => {
                                if (file.documentType == 2) {
                                  return (
                                    <tr className="cursor-pointer" onClick={() => {
                                      setOpenModal(true);
                                      setMyFile(file);
                                    }}>
                                      <td className="px-6 py-4 w-5/12 ">
                                        <div className="text-gray-700"><i className="pi pi-file-pdf" /> {file.description}</div>
                                      </td>
                                      <td className="px-6 py-4 text-gray-500 w-4/12">
                                        <div className=" text-gray-900">{file.code_secondary}</div>
                                      </td>
                                    </tr>
                                  )
                                }
                              })
                            }
                          </tbody>
                        </table>
                      }
                    </div>
                  </div>
                }
                {
                  fileFolder.files.map((folder: FileRecursiveStructure) => {
                    if (folder.documentType == 1) {
                      return (
                        <DocumentRow fileFolder={folder} setOpenModal={setOpenModal} setMyFile={setMyFile} />
                      )
                    }
                  })
                }
              </div>

            </div>
          </section>
          <Footer />
        </div>
      </main>
    </div>
  )

}

(DocumentView as PageWithLayoutType).layout = MainLayout;
export default DocumentView;
