import React, { useEffect, useState } from 'react'
import MainMenu from 'components/layouts/menus/mainMenu';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import { getBreadCrum } from 'api/FetchData/rest/FilesFetch';
import { getLevelById, getMainLevelData } from 'api/FetchData/rest/LevelsFetch';
import useCustomSession from 'hooks/useCustomSession';
import { BreadcrumbStructure, FilesStructure, LevelEstructure } from 'types/UsefullTypes';
import Image from 'next/image'
import FolderItems from 'components/planosInteractivos/navigation/FolderItems';
import { TIPO_PIDS } from 'types/FolderTypes';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const session = await getServerSession(context, authOptions);
  if (session) {
    let dataSend;
    let breadcrumb;
    if (!queryID) {
      const res = await getMainLevelData(session.accessToken);
      dataSend = await res.data;
      const request = await getBreadCrum(null, 1, session.accessToken)
      breadcrumb = await request.data;
    } else {
      try {
        const res = await getLevelById(queryID, session.accessToken);
        dataSend = await res.data;
        const request = await getBreadCrum(queryID, 1, session.accessToken)
        breadcrumb = await request.data;
      } catch {
        const res = await getMainLevelData(session.accessToken);
        dataSend = await res.data;
        const request = await getBreadCrum(null, 1, session.accessToken)
        breadcrumb = await request.data;
      }
    }
    return {
      props: {
        data: dataSend.data[0],
        breadcrumb: breadcrumb.data,
        session,
        origin: 1
      }
    }
  }
  else {
    return {
       redirect: {
        destination: `/login?origin=${context.resolvedUrl}`,
        permanent: false,
      },
    }
  }
}

const NavigationPlane = ({ data, breadcrumb }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const { session, router } = useCustomSession('login')

  const [levelData, setLevelData] = useState<LevelEstructure>(data);
  const [breadcrumLvel, setBreadcrumLvel] = useState<BreadcrumbStructure[]>(breadcrumb);

  const updateFiles = async () => {
    let dataSend;
    if (router.query.id) {
      const res = await getLevelById(router.query.id, session?.accessToken);
      dataSend = await res.data;
    } else {
      const res = await getMainLevelData(session?.accessToken);
      dataSend = await res.data;
    }
    setLevelData(dataSend.data[0])
  }

  useEffect(() => {
    setBreadcrumLvel(breadcrumb)
    setLevelData(data);
  }, [data])

  return (
    <div className="bg-white dark:bg-dark-option-general">
      <div className='p-5 mx-5'>
        <div>
          <div className='text-3xl dark:text-white text-black font-bold'>
            Navegación
          </div>
          <div className='w-full h-1 dark:bg-white bg-gray-900'></div>
        </div>
        <div className='my-2'>
          {
            levelData.id == 6 ?
              null :
              <button className='bg-blue-700 p-1 rounded-md' onClick={router.back}>
                <i className='pi pi-chevron-left text-white' /><span className='text-white'>Atras</span>
              </button>
          }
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
          </div>
        </div>
        <div className='flex flex-wrap p-1'>
          {
            levelData?.levels.map((level: LevelEstructure) => {
              return (
                <div className='relative w-48 h-48 border border-gray-300 bg-gray-100 rounded-lg mx-2 my-2 active:border-blue-500 dark:border-white dark:bg-gray-400'
                  onDoubleClick={() => {
                    router.push({
                      pathname: '/admin/planosInteractivos/navigation',
                      query: { id: level.id }
                    })
                  }}>
                  <div className='relative w-24 h-24 mx-auto'>
                    <Image src={"/folder/fDarkBlue.svg"} layout='fill' />
                  </div>
                  <div className='text-center w-48 p-2 dark:text-white'>{level.name}</div>
                </div>
              )
            })
          }
          {
            levelData?.files.map((file: FilesStructure) => {
              const items = [
                {
                  label: 'Opciones',
                  items: [
                    {
                      label: 'Actualizar Tipo',
                      icon: 'pi pi-refresh',
                      command: () => {
                        //setCurrentFile(file);
                        //setDisplayUpdate(true);
                      }
                    },
                  ]
                }
              ]
              if (file.documentType == TIPO_PIDS) {
                return (
                  <FolderItems file={file} items={items} />
                )
              }
            })
          }

        </div>
      </div>


    </div>
  )
}

NavigationPlane.layout = MainMenu;
export default NavigationPlane