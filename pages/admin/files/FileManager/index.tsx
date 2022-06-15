import React, { useEffect, useRef, useState } from 'react'
import MainMenu from 'components/layouts/menus/mainMenu';
import { hasPermissionRole, redirectError403 } from 'api/Utils/UtilPermissions';
import { getServerSession } from 'next-auth';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import { Menu } from 'primereact/menu';
import { getLevelById, getMainLevelData } from 'api/FetchData/rest/LevelsFetch';
import { getFilesById } from 'api/FetchData/rest/FilesFetch';
import { getButtonsOptions, getInformationLevelFile } from 'components/files/fileManager/utils/Functions';
import useCustomSession from 'hooks/useCustomSession';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);
  const type = context.query.type;
  const id = context.query.id;
  const pathname = context.resolvedUrl;

  if (session) {
    return getInformationLevelFile(id, type, { pathname: pathname, session: session });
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

const FileManager = ({ data }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const { session, router } = useCustomSession("login");
  const menu = useRef<any>(null);
  const [dataContent, setDataContent] = useState();
  const [buttonsInteractions, setButtonsInteractions] = useState<any>([]);

  useEffect(() => {
    if (router.query.type)
      setButtonsInteractions(getButtonsOptions(openModal, router.query.type))
  }, [])

  const openModal = () => {

  }



  return (
    <>
      <div className="px-8 ">
        <div className="flex flex-row items-center justify-between flex-none w-full h-28">
          <div className="flex flex-col w-full space-y-5">
            <div className="flex flex-row justify-between w-full ">
              <p className="text-xl font-extrabold font-nunito dark:text-white">
                Documentos
              </p>
              <div className="flex flex-row items-center flex-none invisible h-8 px-2 space-x-6 lg:visible">
                {
                  //isLevel && <button onClick={openAddLevel} className="flex items-center justify-center h-8 bg-opacity-30 space-x-1">
                  <button onClick={() => {/* openDialog("AddLevel") */ }} className="flex items-center justify-center px-3 bg-gray-700 rounded-lg h-9 space-x-1">
                    {/* <PlusIcon className="w-4 h-4 text-white" /> */}
                    <i className='pi pi-plus w-4 h-4 text-white' />
                    <p className="text-sm font-medium text-white">
                      Nuevo Nivel
                    </p>
                  </button>
                }
                {
                  <button onClick={() => {/* openDialog("AddFolder") */ }} className="flex items-center justify-center px-3 bg-blue-700 rounded-lg h-9 space-x-1">
                    {/* <PlusIcon className="w-4 h-4 text-white" /> */}
                    <i className='pi pi-plus w-4 h-4 text-white' />
                    <p className="text-sm font-medium text-white">
                      Nuevo Folder
                    </p>
                  </button>
                }
                {
                  <button onClick={() => {/* openDialog("AddFile") */ }} className="flex items-center justify-center px-3 bg-green-700 rounded-lg h-9 space-x-1">
                    {/* <PlusIcon className="w-4 h-4 text-white" /> */}
                    <i className='pi pi-plus w-4 h-4 text-white' />
                    <p className="text-sm font-medium text-white">
                      Nuevo Archivo
                    </p>
                  </button>
                }
                {
                  <button onClick={() => {/* openDialog("AddFileEspecific") */ }} className="flex items-center justify-center px-3 bg-green-600 rounded-lg h-9 space-x-2">
                    {/* <PlusIcon className="w-4 h-4 text-white" /> */}
                    <i className='pi pi-plus w-4 h-4 text-white' />
                    <p className="text-sm font-medium text-white">
                      Nuevo Documento
                    </p>
                  </button>
                }

              </div>
            </div>
            <div className="flex flex-row items-center space-x-1">
              <div className="flex flex-grow items-center space-x-1">
                <span className="pl-2 text-xs cursor-pointer dark:text-white" onClick={() => {/* changeReturnLevel(index) */ }}>
                  {"AsdasdaS"}
                </span>
                <span className="text-xs dark:text-white">
                  <i className="pi pi-angle-right w-4 h-4" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="z-10 flex-grow w-full overflow-y-auto bg-white dark:bg-dark-option-general card pb-7">
        <div className="flex flex-row justify-between w-full min-w-full px-6">
          <div className="absolute z-50 bottom-20 right-16 lg:hidden">
            <Menu
              model={buttonsInteractions}
              popup
              ref={menu}
              id="popup_menu"
              style={{ width: '180px' }}
            />

            <button
              className="flex items-center justify-center w-12 h-12 rounded-full bg-pantone-325 dark:bg-button-option"
              onClick={(event) => menu.current.toggle(event)}
            >
              <i className='pi pi-plus text-white dark:text-black' style={{ fontSize: "1.3rem" }} />
            </button>
          </div>
          <div
            className="flex flex-row flex-wrap w-full pb-8 overflow-y-auto border-t-4"
          >
            {/* <Datas
              response={issues}
              functionsLevel={{
                SelectLevel: {
                  function: (SelectCurrentLevel),
                  name: "seleccionar",
                  args: null
                },
                OpenLevel: {
                  function: (changeLevel),
                  name: "seleccionar",
                  args: null
                },
                AddLevel: {
                  function: (SelectCurrentLevel),
                  name: "seleccionar",
                  args: null
                },
                AddFolder: {
                  function: (SelectCurrentLevel),
                  name: "seleccionar",
                  args: null
                },
                UpdateLevel: {
                  function: (openDialog),
                  name: 'Actualizar',
                  args: 'UpdateLevel'
                },
                DeleteLevel: {
                  function: (openDialog),
                  name: 'Eliminar',
                  args: 'RemoveLevel'
                }
              }}
              functionsFile={{
                SelectFile: (SelectCurrentFile),
                OpenFile: {
                  function: (changeFile),
                  name: "seleccionar",
                  args: null
                },
                OpenPDF: {
                  function: (openDialog),
                  name: "Eliminar",
                  args: "ViewDocument"
                },
                OpenVideo: {
                  function: (openDialog),
                  name: "Eliminar",
                  args: "ViewVideo"
                },
                OpenImage: {
                  function: (openDialog),
                  name: "Eliminar",
                  args: "ViewImage"
                },
                AddFile: (() => { }),
                UpdateCommonFile: {
                  function: (openDialog),
                  name: "Eliminar",
                  args: "UpdateCommonFile"
                },
                UpdateFile: {
                  function: (openDialog),
                  name: "Eliminar",
                  args: "UpdateFile"
                },
                UpdateFolder: {
                  function: (openDialog),
                  name: "Eliminar",
                  args: "UpdateFolder"
                },
                DeleteFile: {
                  function: (openDialog),
                  name: "Eliminar",
                  args: "RemoveFolder"
                },
                DownloadFile: (() => console.log),
                ViewInfoFile: (() => console.log)
              }}
            /> */}

          </div>
        </div>
      </div>
    </>
  )
}

FileManager.key = 3;
FileManager.layout = MainMenu;

export default FileManager