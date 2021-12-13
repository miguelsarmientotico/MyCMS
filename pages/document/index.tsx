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
import SidebarNav from 'components/navigation/SidebarNav';
import DocumentRow from 'components/DocumentRow';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const session = await getSession(context);
  if (session) {
    const res = await getFilesById(queryID, session.accessToken);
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
  //Check Type
  let type = false;
  dataFile?.files.forEach((element: FilesStructure) => {
    if (element.documentType == 3) {
      type = true
      return;
    }
  });

  //View PDF Modal
  const [openModal, setOpenModal] = useState(false);
  //Data
  const [myFile, setMyFile] = useState<any>();
  const [fileFolder, setFileFolder] = useState<FileRecursiveStructure>(dataFile);
  const [bread, setBread] = useState<BreadcrumbStructure[]>(breadcrum);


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
      {openModal && <PDFViewer closeModal={setOpenModal} fileInfo={myFile} />}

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
                      <p className="px-3 font-sans text-3xl font-bold text-green-600">{fileFolder.name} </p>
                    </div>

                    <div className="flex-1">
                      <div className="shadow overflow-hidden border border-gray-200 rounded-lg">
                        <table className="min-w-full divide-y divide-gray-200">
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
                                      <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-gray-700"><i className="pi pi-file-pdf" /> {file.description}</div>
                                      </td>
                                      <td className="px-6 py-4 whitespace-nowrap  text-gray-500">
                                        <div className=" text-gray-900">{file.code_secondary}</div>
                                      </td>
                                    </tr>
                                  )
                                }
                              })
                            }
                          </tbody>
                        </table>
                      </div>
                    </div>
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

(DocumentView as PageWithLayoutType).layout = MainLayout;
export default DocumentView;
