import React, {useState, useRef} from 'react';
import useSWR from 'swr';
import IconAdmin from '../../elements/headers/iconAdmin';
import HeaderAdmin from '../../elements/headers/headerAdmin';
import HeaderMenu from '../../elements/headers/headerMenu';
import { Datas } from '../../elements/views/ViewLevelsAndFiles';
import useCustomSession from 'hooks/useCustomSession';
import type {UserToken} from '../../../services/auth-header';
import {
  PlusCircleIcon,
  PlusIcon,
  ArrowCircleUpIcon,
} from '@heroicons/react/outline';
import { 
  ChevronDownIcon,
  ChevronRightIcon,
  CloudIcon,
  ViewGridIcon,
  ViewListIcon,
  HeartIcon,
} from '@heroicons/react/solid';
import type { Level } from 'types/fileManager'
import type { File } from 'types/fileManager'
import type { Response } from 'types/fileManager'
import type { EnlaceHistory } from 'types/fileManager'
import type { Enlace } from 'types/fileManager'
import {fetcher} from 'api/RelengAPI/RelengAPI';

declare module "primereact/dialog";
import DialogAddLevel from 'components/elements/dialogs/DialogAddLevel';
import DialogAddFolder from 'components/elements/dialogs/DialogAddFolder';
import DialogAddFile from 'components/elements/dialogs/DialogAddFile';
import DialogAddFileEspecific from 'components/elements/dialogs/DialogAddFileEspecific';
import DialogRemoveLevel from 'components/elements/dialogs/DialogRemoveLevel';
import DialogRemoveFile from 'components/elements/dialogs/DialogRemoveFile';
import DialogViewDocument from 'components/elements/dialogs/DialogViewDocument';
import DialogViewVideo from 'components/elements/dialogs/DialogViewVideo';
import DialogViewImage from 'components/elements/dialogs/DialogViewImage';
import DialogUpdateFile from 'components/elements/dialogs/DialogUpdateFile';
import DialogUpdateCommonFile from 'components/elements/dialogs/DialogUpdateCommonFile';
import DialogUpdateFolder from 'components/elements/dialogs/DialogUpdateFolder';
import DialogUpdateLevel from 'components/elements/dialogs/DialogUpdateLevel';

import { Menu } from 'primereact/menu';


const endpointsLevel = {
  init: `${process.env.RELENG_API_HOST}levels`,
  others: `${process.env.RELENG_API_HOST}levelEspecific/`,
  post: `${process.env.RELENG_API_HOST}createLevel`,
  delete: `${process.env.RELENG_API_HOST}deleteLevel`
};

const endpointsFile = {
  init: `${process.env.RELENG_API_HOST}files`,
  others: `${process.env.RELENG_API_HOST}fileEspecific/`,
  post: `${process.env.RELENG_API_HOST}createFiles`
};

type DialogType = "AddLevel"|"AddFolder"|"AddFile"|"AddFileEspecific"|"RemoveLevel"|"RemoveFolder"|"RemoveFile"|"UpdateLevel"|"UpdateFile"|"UpdateCommonFile"|"UpdateFolder"|"ViewDocument"|"ViewImage"|"ViewVideo"|"ViewInfo"|"MoveFile"|"MoveLevel"|"";

interface DialogParams{
  level: Level|null;
  file?: File|null;
  type: DialogType;
  estado: boolean;
  cambioEstado: any;
  history:any;
  cambioHistory:any;
  actualizar: any
}

const DialogOpen = (dialogParams:DialogParams) => {

  //const [activeDialog, setActiveDialog] = useState<boolean>(false);
  if(dialogParams.type === "AddLevel" && dialogParams.estado){
    return(
      <DialogAddLevel
        levelParams = {dialogParams.level}
        funcionVer = {(dialogParams.cambioEstado)}
        estado = {dialogParams.estado}
        cambioEstado = {dialogParams.cambioEstado}
        history = {dialogParams.history}
        updateHistory = {dialogParams.cambioHistory}
        actualizar = {dialogParams.actualizar}
      />
    )
  }
  if(dialogParams.type === "UpdateLevel" && dialogParams.estado){
    return(
      <DialogUpdateLevel
        levelParams = {dialogParams.level}
        fileParams = {dialogParams.file}
        estado = {dialogParams.estado}
        cambioEstado = {dialogParams.cambioEstado}
        history = {dialogParams.history}
        updateHistory = {dialogParams.cambioHistory}
        actualizar = {dialogParams.actualizar}
      />
    )
  }
  if(dialogParams.type === "RemoveLevel" && dialogParams.estado){
    return(
      <DialogRemoveLevel
        levelParams = {dialogParams.level}
        fileParams = {dialogParams.file}
        estado = {dialogParams.estado}
        cambioEstado = {dialogParams.cambioEstado}
        history = {dialogParams.history}
        updateHistory = {dialogParams.cambioHistory}
        actualizar = {dialogParams.actualizar}
      />
    )
  }
  if(dialogParams.type === "AddFolder" && dialogParams.estado){
    return(
      <DialogAddFolder
        levelParams = {dialogParams?.level!}
        fileParams = {dialogParams.file}
        estado = {dialogParams.estado}
        cambioEstado = {dialogParams.cambioEstado}
        history = {dialogParams.history}
        updateHistory = {dialogParams.cambioHistory}
        actualizar = {dialogParams.actualizar}
      />
    )
  }
  if(dialogParams.type === "AddFile"){
    return(
      <DialogAddFile
        levelParams = {dialogParams?.level!}
        fileParams = {dialogParams?.file!}
        estado = {dialogParams.estado}
        cambioEstado = {dialogParams.cambioEstado}
        history = {dialogParams.history}
        updateHistory = {dialogParams.cambioHistory}
        actualizar = {dialogParams.actualizar}
      />
    )
  }
  if(dialogParams.type === "AddFileEspecific"){
    return(
      <DialogAddFileEspecific
        levelParams = {dialogParams?.level!}
        fileParams = {dialogParams?.file!}
        estado = {dialogParams.estado}
        cambioEstado = {dialogParams.cambioEstado}
        history = {dialogParams.history}
        updateHistory = {dialogParams.cambioHistory}
        actualizar = {dialogParams.actualizar}
      />
    )
  }
  if(dialogParams.type === "RemoveFolder"){
    return(
      <DialogRemoveFile
        levelParams = {dialogParams?.level!}
        fileParams = {dialogParams?.file!}
        estado = {dialogParams.estado}
        cambioEstado = {dialogParams.cambioEstado}
        history = {dialogParams.history}
        updateHistory = {dialogParams.cambioHistory}
        actualizar = {dialogParams.actualizar}
      />
    )
  }
  if(dialogParams.type === "ViewDocument"){
    return(
      <DialogViewDocument
        levelParams = {dialogParams?.level!}
        fileParams = {dialogParams?.file!}
        estado = {dialogParams.estado}
        cambioEstado = {dialogParams.cambioEstado}
        history = {dialogParams.history}
        updateHistory = {dialogParams.cambioHistory}
        actualizar = {dialogParams.actualizar}
      />
    )
  }
  if(dialogParams.type === "ViewVideo"){
    return(
      <DialogViewVideo
        levelParams = {dialogParams?.level!}
        fileParams = {dialogParams?.file!}
        estado = {dialogParams.estado}
        cambioEstado = {dialogParams.cambioEstado}
        history = {dialogParams.history}
        updateHistory = {dialogParams.cambioHistory}
        actualizar = {dialogParams.actualizar}
      />
    )
  }
  if(dialogParams.type === "ViewImage"){
    return(
      <DialogViewImage
        levelParams = {dialogParams?.level!}
        fileParams = {dialogParams?.file!}
        estado = {dialogParams.estado}
        cambioEstado = {dialogParams.cambioEstado}
        history = {dialogParams.history}
        updateHistory = {dialogParams.cambioHistory}
        actualizar = {dialogParams.actualizar}
      />
    )
  }
  if(dialogParams.type === "UpdateFolder"){
    return(
      <DialogUpdateFolder
        levelParams = {dialogParams?.level!}
        fileParams = {dialogParams?.file!}
        estado = {dialogParams.estado}
        cambioEstado = {dialogParams.cambioEstado}
        history = {dialogParams.history}
        updateHistory = {dialogParams.cambioHistory}
        actualizar = {dialogParams.actualizar}
      />
    )
  }
  if(dialogParams.type === "UpdateCommonFile"){
    return(
      <DialogUpdateCommonFile
        levelParams = {dialogParams?.level!}
        fileParams = {dialogParams?.file!}
        estado = {dialogParams.estado}
        cambioEstado = {dialogParams.cambioEstado}
        history = {dialogParams.history}
        updateHistory = {dialogParams.cambioHistory}
        actualizar = {dialogParams.actualizar}
      />
    )
  }
  if(dialogParams.type === "UpdateFile"){
    return(
      <DialogUpdateFile
        levelParams = {dialogParams?.level!}
        fileParams = {dialogParams?.file!}
        estado = {dialogParams.estado}
        cambioEstado = {dialogParams.cambioEstado}
        history = {dialogParams.history}
        updateHistory = {dialogParams.cambioHistory}
        actualizar = {dialogParams.actualizar}
      />
    )
  }
  return (
    <>
    </>
  );
}


const OptionMenu = () => {

  const menu = useRef<any>(null);
  const cm2 = useRef<any>(null);

  const [token, setToken] = useState<UserToken|null>(null);
  const { session, router } = useCustomSession("/login");
  const [endpoint, setEndpoint] = useState(endpointsLevel.init);
  const [id, setId] = useState("");
  const [type, setType] = useState<"level"|"file">("level");
  const [enlace, setEnlace] = useState<Enlace>({
    endpoint: endpoint,
    id: id,
    type: type
  });

  const { data, error, mutate, isValidating } = useSWR([enlace.endpoint, enlace.id, enlace.type, session], fetcher);

  /**
   * issues: concatenacion de data */
  const issues:Response|null = data ? data : null; 
  console.log("issuesssss", issues);
  /**
   * isEmpty: 
   * si data existe y [0] existe y si su tamaño es 0 return true
   */
  const isEmpty = data?.levels?.length === 0;
  /**
   * isRefreshing: 
   * isValidating === true y data:existe y data.length === size
   */
  const isRefreshing = isValidating && (typeof data !== 'undefined');

  /**Funcion de Historial de Navegación*/
  const [enlaceHistory, setEnlaceHistory] = useState<EnlaceHistory[]>([{name: "Inicio", id:'', type:"level"}]);
  /**Funcion de Abrir Dialog*/ 
  const [isLevel, setIsLevel] = useState<boolean>(true);
  const [isFolder, setIsFolder] = useState<boolean>(false);
  const [isFile, setIsFile] = useState<boolean>(false);

  React.useEffect(() => {
    setToken(token);
  }, []);

  React.useEffect(() => {
    setIsFolder(enlaceHistory.length!==1);
    setIsFile(enlaceHistory[enlaceHistory.length-1].type==="file");
    mutate()
    console.log("hubo una actualizacion")
  }, [enlaceHistory]);

  const [levelCurrentSelected, setLevelCurrentSelected] = useState<Level|null>(null);
  const [fileCurrentSelected, setFileCurrentSelected] = useState<File|null>(null);
  /**
   * Selecciona los datos del Objeto seleccionado
   */
  const SelectCurrentLevel = (level:Level) => {

    console.log("se selecciono:", level)
    setLevelCurrentSelected(level)
  }

  const SelectCurrentFile = (file:File) => {
    console.log("se selecciono:", file)
    console.log("se selecciono file:", file.code_primary)
    setFileCurrentSelected(file)
  }


  const changeReturnLevel = (index:number) => {
    setEnlaceHistory(enlaceHistory.slice(0,index+1));
    let endpoint:string = endpointsLevel.init;
    let id:string = enlaceHistory[index].id;
    let type:"level"|"file" = enlaceHistory[index].type;
    if(id === ''){
      endpoint = endpointsLevel.init;
    }
    if(id !== ''){
      if(type === "level"){
        endpoint = endpointsLevel.others;
      }
      if(type === "file"){
        endpoint = endpointsFile.others;
      }
    }
    setEnlace({
      endpoint: endpoint,
      id: id,
      type: type
    });
  }

  const changeLevel= async(level:Level )=> {
    let endpoint:string = endpointsLevel.init;
    console.log("level",level);
    let historyTemp:EnlaceHistory = {
      name: level?.name!.toString(),
      id: level?.id!.toString(), 
      type:"level"
    }
    console.log("historyTemp", historyTemp);
    setEnlaceHistory([...enlaceHistory, historyTemp]);
    if(level?.id!.toString() === ''){
      endpoint = endpointsLevel.init;
    }
    if(level?.id!.toString() !== ''){
      //if(type === "level"){
      endpoint = endpointsLevel.others;
      //}
      //if(type === "file"){
      //endpoint = endpointsFile.others;
      //}
    }
    setEnlace({
      endpoint: endpoint,
      id: level?.id!.toString(),
      type: "level"
    });
  }

  const changeFile= async(file:File)=> {
    let endpoint:string = endpointsLevel.init;
    let historyTemp:EnlaceHistory = {
      name:file?.name,
      id:file?.id!.toString(), 
      type:"file"
    }
    setEnlaceHistory([...enlaceHistory, historyTemp]);

    if(file?.id.toString() === ''){
      endpoint = endpointsLevel.init;
    }
    if(file?.id.toString() !== ''){
      //if(type === "level"){
      //endpoint = endpointsLevel.others;
      //}
      //if(type === "file"){
      endpoint = endpointsFile.others;
      //}
    }

    setEnlace({
      endpoint: endpoint,
      id: file?.id.toString(),
      type: "file"
    });
  }

  const [dialogState, setDialogState] = useState<boolean>(false);
  const [dialogType, setDialogType] = useState<DialogType>("");
  const openDialog = (dialogType:DialogType) => {
    setDialogState(true);
    setDialogType(dialogType)
  }

  const [visible, setVisible] = React.useState(false);
  const [nestedVisible, setNestedVisible] = React.useState(false);
  //localStorage.theme = 'dark';
  const items = [
    {
      label: 'Nuevo Nivel',
      icon: 'pi pi-plus',
      command: () => {
        openDialog("AddLevel")
      },
      validate: isLevel
    },
    {
      label: 'Nuevo Folder',
      icon: 'pi pi-plus',
      command: () => {
        openDialog("AddFolder")
      },
      validate: isFolder
    },
    {
      label: 'Nuevo Archivo',
      icon: 'pi pi-plus',
      command: () => {
        openDialog("AddFile")
      },
      validate: isFile
    },
    {
      label: 'Nuevo Documento',
      icon: 'pi pi-plus',
      command: () => {
        openDialog("AddFileEspecific")
      },
      validate: isFile
    },
  ];
  console.log('items', items);

  return (
    <>
      <DialogOpen
        level={levelCurrentSelected}
        file={fileCurrentSelected}
        type={dialogType}
        estado= {dialogState}
        cambioEstado={setDialogState}
        history={enlaceHistory}
        cambioHistory={setEnlaceHistory}
        actualizar={mutate}
      />
      {/**Tercera Columna
        * Opcion
        */}
        {/**Herramientas de la opcion*/}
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
                    isLevel && <button onClick={()=>openDialog("AddLevel")} className="flex items-center justify-center px-3 bg-gray-700 rounded-lg h-9 space-x-1">
                      <PlusIcon className="w-4 h-4 text-white" />
                      <p className="text-sm font-medium text-white">
                        Nuevo Nivel
                      </p>
                    </button>
                  }
                  {
                    isFolder && <button onClick={()=>openDialog("AddFolder")} className="flex items-center justify-center px-3 bg-blue-700 rounded-lg h-9 space-x-1">
                      <PlusIcon className="w-4 h-4 text-white" />
                      <p className="text-sm font-medium text-white">
                        Nuevo Folder
                      </p>
                    </button>
                  }
                  {
                    isFile && <button onClick={()=>openDialog("AddFile")} className="flex items-center justify-center px-3 bg-green-700 rounded-lg h-9 space-x-1">
                      <PlusIcon className="w-4 h-4 text-white" />
                      <p className="text-sm font-medium text-white">
                        Nuevo Archivo
                      </p>
                    </button>
                  }
                  {
                    isFile && <button onClick={()=>openDialog("AddFileEspecific")} className="flex items-center justify-center px-3 bg-green-600 rounded-lg h-9 space-x-2">
                      <PlusIcon className="w-4 h-4 text-white" />
                      <p className="text-sm font-medium text-white">
                        Nuevo Documento
                      </p>
                    </button>
                  }
                  <button className="flex items-center justify-center hidden h-8 bg-opacity-30 space-x-1">
                    <ArrowCircleUpIcon className="w-6 h-6 text-blue-500" />
                    <p className="text-sm">
                      Upload...
                    </p>
                    <ChevronDownIcon className="w-4 h-4 text-green-600" />
                  </button>
                </div>
              </div>
              <div className="flex flex-row items-center space-x-1">
                {
                  enlaceHistory.map((enlace, index) => {
                    return(
                      <div key={index} className="flex flex-row items-center space-x-1">
                        {
                          index!==0?
                            <span 
                              className="text-xs dark:text-white"
                            >
                              <ChevronRightIcon className="w-4 h-4" />
                            </span>
                            :
                              null
                        }
                        <span 
                          className="pl-2 text-xs cursor-pointer dark:text-white"
                          onClick={()=>changeReturnLevel(index)}
                        >
                          {enlace.name}
                        </span>
                      </div>
                    );
                  })
                }
              </div>
            </div>
          </div>
        </div>
        {/**Estado de la Aplicacion*/}
        <div 
          className="z-10 flex-grow w-full overflow-y-auto bg-white dark:bg-dark-option-general card pb-7" 
        >
          {/**Aplicacion Vacia*/}
          <div 
            className="flex items-center justify-center hidden w-full h-full "
          >
            <div 
              className="z-20 flex flex-col items-center justify-center w-56 h-56 text-gray-200 space-y-4 rounded-xl"
            >
              <CloudIcon className="w-28 h-28" />
              <p className="text-lg">Empty Cloud Drive</p>
            </div>
          </div>
          {/**thumbnail view*/}
          <div 
            className="flex flex-row justify-between w-full min-w-full px-6"
          >
            <div className="absolute z-50 bottom-20 right-16 lg:hidden">
              <Menu 
                model={items.filter((value:any)=>value.validate)} 
                popup 
                ref={menu} 
                id="popup_menu" 
                style={{width:'180px'}}
              />

              <button 
                className="flex items-center justify-center w-12 h-12 rounded-full bg-pantone-325 dark:bg-button-option"
                onClick={(event) => menu.current.toggle(event)}
              >
                <PlusIcon className="text-white dark:text-black w-7 h-7" />
              </button>
            </div>
            <div 
              className="flex flex-row flex-wrap w-full pb-8 overflow-y-auto border-t-4"
            >
              <Datas 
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
                    function: (changeFile) ,
                    name: "seleccionar" ,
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
                  AddFile: (()=>{}),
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
                  DownloadFile: (()=>console.log),
                  ViewInfoFile: (()=>console.log)
                }}
                /> 

                </div>
                </div>
                {/**list view*/}
                <div className="flex flex-col hidden w-full">
                  {/**header*/}
                  <div className="w-full h-8 px-4 pt-3 bg-gray-400">
                    <div>
                    </div>
                    <table className="items-start h-auto max-w-full min-w-full pr-2 text-xs bg-transparent border-collapse font-nunito">
                      <thead>
                        <tr>
                          <th className="h-5 p-0 mx-0 bg-blue-200 border-b-2 w-3.5">
                          </th>
                          <th className="w-12 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                            <div className="flex flex-row items-start justify-start h-full pt-0 pl-1 bg-gray-500 space-x-0">
                              <div className="w-2 h-4 bg-blue-700">
                              </div>
                              <div className="w-3.5 bg-red-700 mt-0">
                                <HeartIcon />
                              </div>
                            </div>
                          </th>
                          <th className="p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                            <div className="flex flex-row items-start justify-start h-full pt-0 pl-1 bg-gray-500 ">
                              <div className="flex-grow h-4 bg-blue-700">
                                Name
                              </div>
                              <div className="w-3.5 h-4 bg-red-700">
                              </div>
                            </div>
                          </th>
                          <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                            <div className="flex flex-row items-start justify-start h-full pt-0 pl-1 bg-red-500 ">
                              <div className="flex justify-between flex-grow h-4 bg-blue-700">
                                <p className="flex-grow">
                                  Size
                                </p>
                                <ChevronDownIcon className="w-3" />
                              </div>
                              <div className="w-3.5 h-4 bg-red-700">
                              </div>
                            </div>
                          </th>
                          <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                            <div className="flex flex-row items-start justify-start h-full pt-0 pl-1 bg-indigo-500 ">
                              <div className="flex-grow h-4 bg-blue-700">
                                Type
                              </div>
                              <div className="w-3.5 h-4 bg-red-700">
                              </div>
                            </div>
                          </th>
                          <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                            <div className="flex flex-row items-start justify-start h-full pt-0 pl-1 bg-pink-500 ">
                              <div className="flex-grow h-4 bg-blue-700">
                                date added
                              </div>
                              <div className="w-3.5 h-4 bg-red-700">
                              </div>
                            </div>
                          </th>
                          <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2"> <div className="flex flex-row items-start justify-start w-full h-full pt-0 pl-1 bg-gray-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Opciones
                            </div>
                          </div>
                          </th>
                          <th className="w-5 h-5 p-0 ml-0 mr-2 bg-blue-200 border-b-2">
                          </th>
                          <th className="w-6 h-5 p-0 ml-0 mr-2 bg-gray-200 border-b-2">
                          </th>
                        </tr>
                      </thead>
                    </table>
                  </div>
                  {/**body list*/}
                  <div className="px-4">
                    <table className="items-start h-auto max-w-full min-w-full pr-2 text-xs bg-transparent border-collapse font-nunito">
                      <tbody>
                        <tr>
                          <th className="h-9 p-0 mx-0 bg-blue-700 border-b-2 w-3.5">
                          </th>
                          <th className="w-12 h-8 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                            <div className="flex flex-row items-center justify-start h-full pt-0 pl-1 bg-gray-500 space-x-0">
                              <div className="w-2 h-4 bg-blue-700">
                              </div>
                              <div className="w-3.5 bg-red-700 mt-0">
                                <HeartIcon />
                              </div>
                            </div>
                          </th>
                          <th className="p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                            <div className="flex flex-row items-center justify-start h-full px-1 bg-gray-500 ">
                              <div className="flex items-center flex-grow h-4 text-sm bg-blue-700">
                                <ChevronDownIcon className="w-3" />
                                <p className="flex-grow pl-5">
                                  Name
                                </p>
                              </div>
                            </div>
                          </th>
                          <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                            <div className="flex flex-row items-center justify-start h-full px-1 bg-red-500 ">
                              <div className="flex justify-between flex-grow h-4 bg-blue-700">
                                Size
                              </div>
                            </div>
                          </th>
                          <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                            <div className="flex flex-row items-center justify-start h-full px-1 bg-indigo-500 ">
                              <div className="flex-grow h-4 bg-blue-700">
                                Type
                              </div>
                            </div>
                          </th>
                          <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                            <div className="flex flex-row items-center justify-start h-full px-1 bg-pink-500 ">
                              <div className="flex-grow h-4 bg-blue-700">
                                date added
                              </div>
                            </div>
                          </th>
                          <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9"> 
                            <div className="flex flex-row items-center justify-start w-full h-full px-1 bg-gray-500 ">
                              <div className="flex-grow h-4 bg-blue-700">
                                Opciones
                              </div>
                            </div>
                          </th>
                          <th className="w-5 p-0 ml-0 mr-2 bg-blue-200 border-b-2 h-9">
                          </th>
                          <th className="w-6 p-0 ml-0 mr-2 bg-gray-200 border-b-2 h-9">
                          </th>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                </div>
                {/**Opciones de Heramienta General*/}
                <div className="z-10 flex flex-row items-center justify-between flex-none hidden w-full h-16 bg-gray-200">
                  <span className="text-xs pl-7">
                    Cloud Drive
                  </span>
                  <div className="flex">
                    <div className="flex flex-row items-center flex-none h-8 px-2 space-x-6">
                      <button className="flex items-center justify-center h-8 space-x-1">
                        <PlusCircleIcon className="w-6 h-6 text-green-600" />
                        <p className="text-sm">
                          New Folder
                        </p>
                      </button>
                      <button className="flex items-center justify-center h-8 space-x-1">
                        <ArrowCircleUpIcon className="w-6 h-6 text-blue-500" />
                        <p className="text-sm">
                          Upload...
                        </p>
                        <ChevronDownIcon className="w-4 h-4 text-green-600" />
                      </button>
                    </div>
                    <div className="flex flex-row items-center flex-none h-8 px-4 space-x-3">
                      <button className="flex items-center justify-center w-6 h-6 ">
                        <ViewListIcon className="w-6 h-6 " />
                      </button>
                      <button className="flex items-center justify-center w-6 h-6 ">
                        <ViewGridIcon className="w-6 h-6 " />
                      </button>
                    </div>
                  </div>
                </div>
                </>
  );
                }

                export default OptionMenu;
