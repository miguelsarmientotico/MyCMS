import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import Head from 'next/head';
import Image from 'next/image'
import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { ChevronLeftIcon } from '@heroicons/react/solid';
import PDFViewer from "../../components/PDFViewer";
import TopBanner from 'components/TopBanner';
import Footer from 'components/Footer';
import { useEffect } from 'react';
import { getSession, useSession } from 'next-auth/client';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getBreadCrumByFileID, getFilesById, getFilesByIdRecursisve } from 'api/FetchData/rest/FilesFetch';
import { BreadcrumbStructure, FileRecursiveStructure, FilesStructure } from 'types/UsefullTypes';

import DocumentRow from 'components/DocumentRow';
import BreadManual from 'components/elements/common/BreadManual';
import Link from 'next/link';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const session = await getSession(context);
  if (session) {
    const res = await getFilesByIdRecursisve(queryID, session.accessToken);
    const data = await res.data;
    const dataFile = data.data[0];

    const response = await getBreadCrumByFileID(queryID, session.accessToken);
    const bread = await response.data;
    return {
      props: { session, dataFile, origin: { from: 2, id: queryID }, breadcrum: bread.data }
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

const DocumentView: React.FunctionComponent = ({ dataFile, origin, breadcrum }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const router = useRouter();
  const [session, loading] = useSession();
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
        } else if (doc == 1) {
          check = true;
        } else if (doc == 12) {
          check = true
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
    if (!session) {
      if (!loading) {
        router.push('/login');
      }
    }
    setFileFolder(dataFile);
    setOrigen(origin)
  }, [loading, session, dataFile])

  if (typeof window !== "undefined" && loading) return null;
  

  // Acomodo para PFD recursivos
  if (fileFolder.id == 459 || fileFolder.id == 464 || fileFolder.id == 467) {
    return (
      <div>
        <Head>
          <title> Antapaccay - {fileFolder.name} </title>
          <meta name="description" content="Docuemntos de la aplicacion" />
          <link rel="icon" href="/favicon.ico" />
        </Head>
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
                <div>
                  <div className="w-full h-auto p-3 rounded-lg bg-colorbottom2 bg-opacity-40 space-y-2">
                    <BreadManual bread={bread}></BreadManual>
                    <p className="px-3 font-sans text-3xl font-bold text-ant-blue-600">{fileFolder.name} </p>
                  </div>
                  {
                    <div className="flex justify-center pt-3">
                      <div className="shadow border border-gray-300 rounded-lg p-8">
                        {
                          fileFolder?.files?.map((file: FileRecursiveStructure) => {
                            if (file.documentType == 12) {
                              return (
                                <Link href={{
                                  pathname: "/interactivo/pfd",
                                  query: { id: file.id }
                                }} >
                                  <button className="transform transition hover:scale-110 duration-500 p-3"
                                  >
                                    <div className="flex flex-col mx-px my-4 rounded-lg shadow-2xl bg-ant-blue-400 w-48 h-64 hover:bg-colorcardactivate1 duration-500">
                                      <div className="relative flex items-center justify-center flex-1 h-1/2">
                                        <Image src={file.icon_url} alt="Logo" layout="fill" objectFit="cover" className="rounded-tl-lg rounded-tr-lg" />
                                      </div>
                                      <div className="flex flex-col items-center justify-center flex-1 h-1/2">
                                        <div className="flex items-center justify-center h-full">
                                          <p className="text-base font-semibold text-center overflow-y-auto text-white">{file.name}</p>
                                        </div>
                                      </div>
                                    </div>
                                  </button>
                                </Link>
                              )
                            }
                          })
                        }
                      </div>
                    </div>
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

  return (
    <div>
      {openModal && <PDFViewer closeModal={setOpenModal} fileInfo={myFile} />}

      <Head>
        <title> Tintaya - {fileFolder.name} </title>
        <meta name="description" content="Docuemntos de la aplicacion" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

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
              <div>
                <div className="w-full h-auto p-3 rounded-lg bg-colorbottom2 bg-opacity-40 space-y-2">
                  <BreadManual bread={bread}></BreadManual>
                  <p className="px-3 font-sans text-3xl font-bold text-ant-blue-600">{fileFolder.name} </p>
                </div>

                {
                  checkDocs(fileFolder.files) &&
                  <div className="flex-1">
                    <div className="shadow overflow-hidden border border-gray-200 rounded-lg pl-4">
                      {
                        fileFolder?.files?.map((file: FileRecursiveStructure) => {
                          if (file.documentType == 2) {
                            return (
                              <button className="transform transition hover:scale-110 duration-500"
                                onClick={() => {
                                  setOpenModal(true);
                                  setMyFile(file);
                                }}>
                                <div className="flex flex-col mx-px my-4 rounded-lg shadow-2xl bg-ant-blue-400 w-48 h-64 hover:bg-colorcardactivate1 duration-500">
                                  <div className="relative flex items-center justify-center flex-1 h-1/2">
                                    {
                                      file.cover_url ?
                                        (<Image src={file.cover_url} alt="Logo" layout="fill" objectFit="cover" className="rounded-tl-lg rounded-tr-lg" />) :
                                        (<Image src="/img/document.png" alt="Logo" layout="fill" objectFit="cover" className="rounded-tl-lg rounded-tr-lg" />)
                                    }

                                  </div>
                                  <div className="flex flex-col items-center justify-center flex-1 h-1/2">
                                    <div className="flex items-center justify-center h-full">
                                      <p className="text-sm font-semibold text-center overflow-y-auto text-white">
                                        {file.tag}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </button>
                            )
                          }
                        })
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
