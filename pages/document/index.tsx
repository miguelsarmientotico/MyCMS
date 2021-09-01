import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import axios from 'axios';
import Head from 'next/head';
import Image from 'next/image';
import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { ChevronLeftIcon } from '@heroicons/react/solid';
import PDFViewer from "../../components/PDFViewer";
import DocumentRow from "../../components/DocumentRow";
import TopBanner from 'components/TopBanner';
import Link from 'next/link';
import Footer from 'components/Footer';
import { useEffect } from 'react';
import { useSession } from 'next-auth/client';

const DocumentView: React.FunctionComponent = () => {
  const Router = useRouter();
  const [session, loading] = useSession();
  let reqId = Router.query.id
  /**
   * openModal : Boolean para editar el estado del Modal
   * myFile : Objeto con información del Documento seleccionado
   * fileFolder : Arreglo del Files hijos (entre documentos y Folders)
   * folderName : Nombre del folder relacionado al ID recabado en el query
   */
  const [openModal, setOpenModal] = useState(false);
  const [myFile, setMyFile] = useState([]);
  const [fileFolder, setFileFolder] = useState<any>([]);
  const [folderName, setFolderName] = useState<any>([]);

  /**
   * Hook React useEffect
   */
  useEffect(() => {
    /**
     * Consumo de la API con el ID recabado desde la query enviada.
     * @param token Token requerido para el consumo de las API's del backend
     */
    const reqData = async (token: any) => {
      const res = await axios.get(process.env.apiURL + '/fileEspecific/' + reqId, {
        headers: {
          'Authorization': "Bearer " + token
        }
      });
      const data = await res.data;
      try {

        setFileFolder(data.data[0].files);
        setFolderName(data.data[0].name);
      } catch (err) {
        console.log(err);
      }
    }

    if (!session && !loading) {
      Router.push('/login');
    }
    if (session) {
      reqData(session.accessToken);
    }
  }, [reqId, session, loading])

  /**
   * Funcion para regresar a la PAGE previa
   */
  const changePagePrevious = () => {
    Router.back();
  };

  return (
    <div>
      {openModal && <PDFViewer closeModal={setOpenModal} fileInfo={myFile} />}

      <Head>
        <title>Main</title>
        <meta name="description" content="Login de la aplicacion" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="bg-center bg-no-repeat bg-cover bg-fondo-login">
        {/* body */}
        <div className="flex flex-col justify-end flex-1 min-h-screen bg-white bg-opacity-80">
          {/* Header Menu */}
          <div className="flex items-center justify-between hidden h-20 bg-white shadow-2xl lg:flex">
            <TopBanner />
            <div className="flex h-full items-center justify-end mr-20 font-semibold tracking-tighter text-yellow-400 ">
              <div className="flex h-full items-center justify-start">
                <Link href="/main">
                  <button className="block h-full bg-none hover:bg-gray-500 hover:bg-opacity-25 px-6 font-semibold">
                    Menu Principal
                  </button>
                </Link>
              </div>
            </div>
          </div>
          {/* Seccion Intemedia */}
          {
            <section className="container flex-1 h-0 px-8 py-8 mx-auto bg-white bg-opacity-80">
              <div className="flex flex-col flex-grow max-h-full min-h-full space-y-3">
                <div className="flex ">
                  <button className="w-auto px-3 border-2 border-white rounded-lg" onClick={changePagePrevious}>
                    <div className="flex items-center">
                      <ChevronLeftIcon className="w-auto h-6 m-0 -ml-2 text-blue-700" />
                      <p className="text-blue-700">Atras</p>
                    </div>
                  </button>
                </div>

                <div className="w-full h-auto p-3 rounded-lg bg-colorbottom2 bg-opacity-40 space-y-2">
                  <p className="px-3 text-base font-semibold text-green-500">Manual Interactivo</p>
                  <p className="px-3 font-sans text-3xl font-bold text-green-600">{folderName} </p>
                </div>
                <div className="flex-1 h-0 overflow-y-auto ">
                  <div className="flex flex-wrap justify-start flex-1 px-4 pt-4 border border-gray-200 rounded-lg shadow-xl">
                    {
                      fileFolder.map((file: any) => {
                        if (file.documentType == 2) {
                          return (
                            <button className="transform hover:scale-110 duration-500"
                              onClick={() => {
                                setOpenModal(true);
                                setMyFile(file);
                              }}>
                              <div className="flex flex-col mx-px my-4 rounded-lg shadow-2xl shadow-inner bg-colorbottom1 w-44 h-60">
                                <div className="relative flex items-center justify-center flex-1 w-full h-full ">
                                  {
                                    file.cover_url ?
                                      (<Image src={file.cover_url} alt="Logo" layout="fill" objectFit="cover" className="rounded-tl-lg rounded-tr-lg" />) :
                                      (<Image src="/img/document.png" alt="Logo" layout="fill" objectFit="cover" className="rounded-tl-lg rounded-tr-lg" />)
                                  }

                                </div>
                                <div className="flex flex-col items-center justify-center flex-1 w-full h-full">
                                  <div className="flex items-center justify-center h-1/5 ">
                                    <p className="text-base font-semibold text-center text-white">
                                      {file.tag}
                                    </p>
                                  </div>
                                  <div className="flex items-center justify-center hidden px-4 py-2 h-4/5">
                                    <p className="items-center text-xs text-center text-white align-middle">
                                      {file.tag}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </button>
                          );
                        } else if (file.documentType == 3) {
                          return (
                            <button className="transform hover:scale-110 duration-500">
                              <Link href={{
                                pathname: "/video",
                                query: { id: file.id }
                              }}>
                                <div className="grid grid-rows-3 mx-px my-4 shadow-2xl shadow-inner bg-colorbottom1 w-60 h-60">
                                  <div className="relative row-span-2 flex items-center justify-center w-full h-full ">
                                    {
                                      file.cover_url ?
                                        (<Image src={file.cover_url} alt="Logo" layout="fill" objectFit="cover" className="rounded-tl-lg rounded-tr-lg" />) :
                                        (<Image src="/img/video.png" alt="Logo" layout="fill" objectFit="cover" className="rounded-tl-lg rounded-tr-lg" />)
                                    }
                                  </div>
                                  <div className="flex flex-col items-center justify-center flex-1 w-full h-full">
                                    <div className="flex items-center justify-center h-1/5 ">
                                      <p className="text-base font-semibold text-center text-white">
                                        {file.tag}
                                      </p>
                                    </div>
                                    <div className="flex items-center justify-center hidden px-4 py-2 h-4/5">
                                      <p className="items-center text-xs text-center text-white align-middle">
                                        {file.tag}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </Link>
                            </button>
                          )
                        }
                      })
                    }
                  </div>
                </div>

                {
                  fileFolder.map((section: any) => {
                    if (section.documentType == 1) {
                      return (
                        <DocumentRow unitFileDataID={section.id} setModal={setOpenModal} fileInfo={setMyFile} />
                      )
                    }
                  })
                }
              </div>
            </section>

          }
          {/* Seccion Final */}
          <Footer ></Footer>
        </div>
      </main>
    </div>
  )

}

(DocumentView as PageWithLayoutType).layout = MainLayout;
export default DocumentView;
