import React, { useEffect, useRef, useState } from 'react'
import MainMenu from 'components/layouts/menus/mainMenu';
import { getServerSession } from 'next-auth';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import { getButtonsOptions, getInformationLevelFile } from 'components/files/fileManager/utils/Functions';
import useCustomSession from 'hooks/useCustomSession';
import { OptionsButton } from 'types/fileManager';
import ModalCreate from 'components/files/fileManager/utils/ModalCreate';
import BreadCrumFileAndLevel from 'components/files/fileManager/utils/BreadCrumFileAndLevel';
import { BreadCrumFull, FileFolder, FilesStructure, LevelEstructure } from 'types/UsefullTypes';
import { CREATE_ESPECIFIC_FILE, CREATE_FILE, CREATE_FOLDER, CREATE_LEVEL, FILE_CONTENT, LEVEL_CONTENT } from 'types/Constantes';
import ModalUpdateFile from 'components/files/fileManager/utils/ModalUpdateFile';
import { Toast } from 'primereact/toast';
import { ArrowCircleRightIcon, DotsHorizontalIcon } from '@heroicons/react/outline';
import { Menu } from 'primereact/menu'
import FolderData from 'components/files/fileManager/DataGrid/FolderData';
import LevelData from 'components/files/fileManager/DataGrid/LevelData';
import { getFilesById } from 'api/FetchData/rest/FilesFetch';
import { getLevelById, mainLevel } from 'api/FetchData/rest/LevelsFetch';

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

const FileManager = ({ data, breadcrum, icons }: InferGetServerSidePropsType<typeof getServerSideProps>) => {

  const { session, router } = useCustomSession("login");
  const toast = useRef<any>(null);

  const menu = useRef<any>(null);
  const [dataContent, setDataContent] = useState<any>(data);
  const [breadcrumContent, setBreadcrumContent] = useState<BreadCrumFull[]>([]);

  const [buttonsInteractions, setButtonsInteractions] = useState<OptionsButton[]>([]);

  const [visibleModal, setVisibleModal] = useState(false);
  const [typeModalOpen, setTypeModalOpen] = useState<any>();
  const [visibleUploadModal, setVisibleUploadModal] = useState(false);

  useEffect(() => {
    setButtonsInteractions(getButtonsOptions(openModal, router.query.type))
    setDataContent(data);
    setBreadcrumContent(breadcrum);
  }, [data])


  const openModal = (type: any) => {
    console.log(type)
    if (type == CREATE_LEVEL || type == CREATE_FOLDER) {
      setTypeModalOpen(type);
      setVisibleModal(true);
    } else if (type == CREATE_ESPECIFIC_FILE) {
      setVisibleUploadModal(true)
    }
  }

  const closeModal = () => {
    setVisibleModal(false);
    setVisibleUploadModal(false);
  }

  const refreshFolderContent = async () => {
    let request = await getFilesById(router.query.id, session?.accessToken);
    let payload = await request.data;
    setDataContent(payload.data[0]);
  }
  const refreshLevelContent = async () => {
    let request = await getLevelById(router.query.id ? router.query.id : mainLevel, session?.accessToken);
    let payload = await request.data;
    setDataContent(payload.data[0]);
  }

  return (
    <>
      <div className="px-8 ">
        <Toast ref={toast} />
        <ModalCreate
          type={typeModalOpen}
          closeModal={closeModal}
          status={visibleModal}
          toast={toast}
          icons={icons}
          refreshLevel={refreshLevelContent}
          refreshFolder={refreshFolderContent} />

        <ModalUpdateFile
          closeModal={closeModal}
          status={visibleUploadModal}
          toast={toast}
          refresh={refreshFolderContent} />

        <div className="flex flex-row items-center justify-between flex-none w-full h-28">
          <div className="flex flex-col w-full space-y-5">
            <div className="flex flex-row justify-between w-full ">
              <p className="text-xl font-extrabold font-nunito dark:text-white">
                Documentos
              </p>
              <div className="flex flex-row items-center flex-none invisible h-8 px-2 space-x-6 lg:visible">
                {
                  buttonsInteractions?.map((option) => {
                    return (
                      <button onClick={() => option.command()} className={`flex items-center justify-center px-3 rounded-lg h-9 space-x-2 ${option.class}`}>
                        {/* <PlusIcon className="w-4 h-4 text-white" /> */}
                        <i className='pi pi-plus w-4 h-4 text-white' />
                        <p className="text-sm font-medium text-white">
                          {option.label}
                        </p>
                      </button>
                    )
                  })
                }
              </div>
            </div>
            <div className="flex flex-row items-center space-x-1">
              <div className="flex flex-grow items-center space-x-1">
                <BreadCrumFileAndLevel breadcrum={breadcrumContent} />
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
          {
            (router.query.type && router.query.type == FILE_CONTENT) &&
            <FolderData data={dataContent} setData={setDataContent} toast={toast} icons={icons} />
          }
          {
            (router.query.type == LEVEL_CONTENT || router.query.type == undefined) &&
            <LevelData data={dataContent} setData={setDataContent} toast={toast} icons={icons} />
          }
        </div>
      </div>
    </>
  )
}

FileManager.key = 3;
FileManager.layout = MainMenu;

export default FileManager