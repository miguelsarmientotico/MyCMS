import React, { useEffect, useState } from 'react'
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import Link from 'next/link'
import Image from 'next/image'
import { getSession, useSession } from 'next-auth/client';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getEquiposInteractivos } from 'api/FetchData/rest/InteractivosFetch';
import { Equipments } from 'types/EquipmentType';
import { Dialog } from 'primereact/dialog';
import { Accordion, AccordionTab } from 'primereact/accordion';
import ReactPlayer from 'react-player';
import MainMenu from 'components/layouts/menus/mainMenu';
import { getBreadCrum } from 'api/FetchData/levelfile/LevelFilesService';
import { useRouter } from 'next/router';
import { BreadcrumbStructure } from 'types/UsefullTypes';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const session = await getSession(context);
  if (session) {
    try {
      const request = await getEquiposInteractivos(queryID, session.accessToken);
      const response = await request.data;
      const dataSend = response.data;

      const requestBread = await getBreadCrum(queryID, 2, session.accessToken)
      const breadcrumb = await requestBread.data;

      return {
        props: {
          data: dataSend,
          breadcrumb: breadcrumb.data,
          session,
          origin: 1
        }
      }
    } catch {
      return {
        redirect: {
          destination: '/login',
          permanent: false,
        },
      }
    }
  }
  else {
    return {
      redirect: {
        destination: '/login',
        permanent: false,
      },
    }
  }
}

const equipment: React.FunctionComponent = ({ data, breadcrumb }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const [session, loading] = useSession();
  const router = useRouter();
  const [equipmentsList, setEquipmentsList] = useState<Equipments[]>(data);
  const [currentEquipment, setCurrentEquipment] = useState<Equipments>();
  const [displayView, setDisplayView] = useState(false);
  const [displayMultimedia, setDisplayMultimedia] = useState(false);
  const [multimedia, setMultimedia] = useState({ link: '', tipo: 0 })
  const [breadcrumLvel, setBreadcrumLvel] = useState<BreadcrumbStructure[]>(breadcrumb);



  const EditButton = React.forwardRef(({ onClick, href }: any, ref: any) => {
    return (
      <a href={href} onClick={onClick} ref={ref}>
        <i className="bg-yellow-500 pi pi-pencil text-white rounded-sm p-2" />
      </a>
    )
  })

  const checkValidDate = (input: string | undefined | null) => {
    if (input != null && input) {
      if (input.trim() != "")
        return true;
    }
    return false;
  }
  const classInactive = (active: boolean) => {
    return active ? "cursor-pointer" : "cursor-not-allowed";
  }

  useEffect(() => {
    if (!session) {
      if (!loading) {
        router.push('/login');
      }
    }
    setEquipmentsList(data);
    setBreadcrumLvel(breadcrumb)
  }, [loading, data])



  return (
    <div>
      <Dialog header="Recurso Multimedia" visible={displayMultimedia} className='w-11/12 md:w-7/12 h-4/6 m-5' onHide={() => setDisplayMultimedia(false)}>
        <div className='space-y-3 bg-gray-100'>
          <div className='flex items-center justify-center'>
            {
              multimedia.tipo == 0 ?
                <div className='relative w-96 h-96'>
                  <ReactPlayer
                    url={multimedia.link}
                    controls={true}
                    width="100%"
                    height="100%"
                    config={{
                      file: {
                        attributes: {
                          controlsList: 'nodownload'
                        }
                      }
                    }}></ReactPlayer>
                </div>
                :
                <div className='relative w-96 h-96'><Image src={multimedia.link} loader={() => multimedia.link} layout='fill'></Image></div>
            }
          </div>
          <div className='flex m-3 p-3 absolute bottom-0 right-0'>
            <button className='text-white bg-green-500 rounded-md hover:bg-green-600 p-1 m-2'
              onClick={() => { setDisplayMultimedia(false) }}>
              Cerrar
            </button>
          </div>
        </div>
      </Dialog>
      <Dialog header="Equipo Interactivo" visible={displayView} className='w-11/12 md:w-3/6 xl:2/5 h-4/6 m-5' onHide={() => setDisplayView(false)}>
        <div className='space-y-3 p-5'>
          <div><span className='font-bold'>Equipo Seleccionado: </span><span className='font-medium'> {currentEquipment?.name}</span></div>
          <div><span className='font-bold'>Nombre Ingles </span><span className='font-medium'> {currentEquipment?.name_english}</span></div>
          <div><span className='font-bold'>Codigo </span><span className='font-medium'> {currentEquipment?.code}</span></div>
          <div>
            <span className='font-bold'>URL Interactivo </span>
            <span className='font-medium'> {checkValidDate(currentEquipment?.url_iteractivo) ? currentEquipment?.url_iteractivo : "No tiene una URL agregada"}</span>
            {checkValidDate(currentEquipment?.url_iteractivo) && <a href={currentEquipment?.url_iteractivo} target="_blank"><i className='pi pi-external-link hover:shadow-md' /></a>}
          </div>
          <div>
            <Accordion multiple>
              {
                currentEquipment?.description_1 &&
                <AccordionTab header={<div className='text-black'>Descripción 1</div>}>
                  <div dangerouslySetInnerHTML={{ __html: currentEquipment?.description_1 }} />
                </AccordionTab>
              }
              {
                currentEquipment?.description_2 &&
                <AccordionTab header={<div className='text-black'>Descripción 2</div>}>
                  <div dangerouslySetInnerHTML={{ __html: currentEquipment?.description_2 + "" }} />
                </AccordionTab>
              }
            </Accordion>
          </div>

          <div className={`flex items-center ${classInactive(checkValidDate(currentEquipment?.main))}`}>
            <div className='bg-green-500 text-white p-1 rounded'
              onClick={() => {
                if (checkValidDate(currentEquipment?.main)) {
                  console.log(currentEquipment)
                  setDisplayMultimedia(true);
                  setMultimedia({ link: currentEquipment?.main + '', tipo: 1 })
                }
              }}>Imagen Principal<i className='pi pi-eye text-white rounded-sm p-2' />
            </div>
          </div>
          <div className={`flex items-center ${classInactive(checkValidDate(currentEquipment?.cover))}`}>
            <div className='bg-green-500 text-white p-1 rounded'
              onClick={() => {
                if (checkValidDate(currentEquipment?.cover)) {
                  setDisplayMultimedia(true);
                  setMultimedia({ link: currentEquipment?.cover + '', tipo: 1 })
                }
              }}>Imagen Cover<i className='pi pi-eye text-white rounded-sm p-2' />
            </div>
          </div>
          <div className={`flex items-center ${classInactive(checkValidDate(currentEquipment?.gift))}`}>
            <div className='bg-green-500 text-white p-1 rounded'
              onClick={() => {
                if (checkValidDate(currentEquipment?.gift)) {
                  setDisplayMultimedia(true);
                  setMultimedia({ link: currentEquipment?.gift + '', tipo: 1 })
                }
              }}>Imagen Gif<i className='pi pi-eye text-white rounded-sm p-2' /></div>
          </div>
          <div className={`flex items-center ${classInactive(checkValidDate(currentEquipment?.video_imagen))}`}>
            <div className='bg-green-500 text-white p-1 rounded'
              onClick={() => {
                if (checkValidDate(currentEquipment?.video_imagen)) {
                  setDisplayMultimedia(true);
                  setMultimedia({ link: currentEquipment?.video_imagen + '', tipo: 1 })
                }
              }}
            >Video Imagen<i className='pi pi-eye text-white rounded-sm p-2' /></div>
          </div>
          <div className={`flex items-center ${classInactive(checkValidDate(currentEquipment?.video))}`}>
            <div className='bg-green-500 text-white p-1 rounded'
              onClick={() => {
                if (checkValidDate(currentEquipment?.video)) {
                  setDisplayMultimedia(true);
                  setMultimedia({ link: currentEquipment?.video + '', tipo: 0 })
                }
              }}>Video<i className='pi pi-eye text-white rounded-sm p-2' /></div>
          </div>

          <div className='flex m-3 p-3 absolute bottom-0 right-0'>
            <button className='text-white bg-green-500 rounded-md hover:bg-green-600 p-1 m-2'
              onClick={() => { setDisplayView(false) }}>
              Cerrar
            </button>
          </div>
        </div>
      </Dialog >
      <div className='p-5 mx-5'>
        <div className='text-3xl dark:text-white text-black font-bold'>Lista de Equipos</div>
        <div className='w-full h-1 dark:bg-white bg-gray-900'></div>
        <div className='my-2'>
          <button className='bg-blue-700 p-1 rounded-md' onClick={router.back}>
            <i className='pi pi-chevron-left text-white' /><span className='text-white'>Atras</span>
          </button>
          <div className='text-black dark:text-white mt-2'>
            {
              breadcrumLvel?.map((step: BreadcrumbStructure) => {
                return (
                  <span className='hover:bg-gray-300' onClick={() => {
                    router.push({
                      pathname: '/equipments',
                      query: { id: step.id }
                    })
                  }}>{step.name} <i className='pi pi-chevron-right'></i></span>
                )
              })
            }
            <span>{"Equipos Interactivos"} <i className='pi pi-chevron-right'></i></span>
          </div>
        </div>
      </div>
      <div className='w-full'>
        <div className="flex flex-col mx-auto">
          <div className="overflow-x-auto">
            <div className="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
              <div className="overflow-hidden border-b border-gray-200">
                <table className="divide-y divide-gray-200 w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider " >
                        Nombre del Equipo
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" >
                        Nombre en Ingles
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" >
                        Codigo
                      </th>
                      <th scope="col" className="relative px-6 py-3 w-2/12">
                        <span className="sr-only">Acciones</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800">
                    {
                      equipmentsList?.map((entry: Equipments, index: any) => (
                        <tr key={index}>
                          <td className="px-6 py-4">
                            <div className=" text-gray-900 dark:text-white">{entry.name}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className=" text-gray-900 dark:text-white">{entry?.name_english}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className=" text-gray-900 dark:text-white truncate">{entry.code}</div>
                          </td>
                          <td>
                            <div className="flex space-x-2 items-center">
                              <button onClick={() => {
                                setCurrentEquipment(entry);
                                setDisplayView(true);
                              }}>
                                <i className='bg-green-500 pi pi-eye text-white rounded-sm p-2' />
                              </button>
                              <Link href={{ pathname: '/equipments/actions/EditEquipment', query: { id: entry.id } }} passHref>
                                <EditButton />
                              </Link>
                            </div>
                          </td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div >
  )
}

(equipment as PageWithLayoutType).layout = MainMenu;
export default equipment
