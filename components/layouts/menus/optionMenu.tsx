import React, {useState, useRef} from 'react';
import useSWR from 'swr';
import SearchAdmin from '../../elements/searchs/searchAdmin';
import HeaderAdmin from '../../elements/headers/headerAdmin';
import { Datas } from '../../elements/views/ViewLevelsAndFiles';
import { useSession } from "next-auth/client"
import type {UserToken} from '../../../services/auth-header';
import {
  PlusCircleIcon,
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
import DialogUpdateFolder from 'components/elements/dialogs/DialogUpdateFolder';

import { ContextMenu } from 'primereact/contextmenu';


const items = [
  {
    label: 'File',
    icon: 'pi pi-fw pi-file',
    items: [
      {
        label: 'New',
        icon: 'pi pi-fw pi-plus',
        items: [
          {
            label: 'Bookmark',
            icon: 'pi pi-fw pi-bookmark'
          },
          {
            label: 'Video',
            icon: 'pi pi-fw pi-video'
          },

        ]
      },
      {
        label: 'Delete',
        icon: 'pi pi-fw pi-trash'
      },
      {
        separator: true
      },
      {
        label: 'Export', icon: 'pi pi-fw pi-external-link' } ]
  },
  {
    label: 'Edit',
    icon: 'pi pi-fw pi-pencil',
    items: [
      {
        label: 'Left',
        icon: 'pi pi-fw pi-align-left'
      },
      {
        label: 'Right',
        icon: 'pi pi-fw pi-align-right'
      },
      {
        label: 'Center',
        icon: 'pi pi-fw pi-align-center'
      },
      {
        label: 'Justify',
        icon: 'pi pi-fw pi-align-justify'
      },

    ]
  },
  {
    label: 'Users',
    icon: 'pi pi-fw pi-user',
    items: [
      {
        label: 'New',
        icon: 'pi pi-fw pi-user-plus',

      },
      {
        label: 'Delete',
        icon: 'pi pi-fw pi-user-minus',

      },
      {
        label: 'Search',
        icon: 'pi pi-fw pi-users',
        items: [
          {
            label: 'Filter',
            icon: 'pi pi-fw pi-filter',
            items: [
              {
                label: 'Print',
                icon: 'pi pi-fw pi-print'
              }
            ]
          },
          {
            icon: 'pi pi-fw pi-bars',
            label: 'List'
          }
        ]
      }
    ]
  },
  {
    label: 'Events',
    icon: 'pi pi-fw pi-calendar',
    items: [
      {
        label: 'Edit',
        icon: 'pi pi-fw pi-pencil',
        items: [
          {
            label: 'Save',
            icon: 'pi pi-fw pi-calendar-plus'
          },
          {
            label: 'Delete',
            icon: 'pi pi-fw pi-calendar-minus'
          }
        ]
      },
      {
        label: 'Archieve',
        icon: 'pi pi-fw pi-calendar-times',
        items: [
          {
            label: 'Remove',
            icon: 'pi pi-fw pi-calendar-minus'
          }
        ]
      }
    ]
  },
  {
    separator: true
  },
  {
    label: 'Quit',
    icon: 'pi pi-fw pi-power-off'
  }
];

const items2 = [
  {
    label: 'Edit',
    icon: 'pi pi-fw pi-pencil',
    items: [
      {
        label: 'Left',
        icon: 'pi pi-fw pi-align-left'
      },
      {
        label: 'Right',
        icon: 'pi pi-fw pi-align-right'
      },
      {
        label: 'Center',
        icon: 'pi pi-fw pi-align-center'
      },
      {
        label: 'Justify',
        icon: 'pi pi-fw pi-align-justify'
      },

    ]
  },
  {
    label: 'Users',
    icon: 'pi pi-fw pi-user',
    items: [
      {
        label: 'New',
        icon: 'pi pi-fw pi-user-plus',

      },
      {
        label: 'Delete',
        icon: 'pi pi-fw pi-user-minus',

      },
      {
        label: 'Search',
        icon: 'pi pi-fw pi-users',
        items: [
          {
            label: 'Filter',
            icon: 'pi pi-fw pi-filter',
            items: [
              {
                label: 'Print',
                icon: 'pi pi-fw pi-print'
              }
            ]
          },
          {
            icon: 'pi pi-fw pi-bars',
            label: 'List'
          }
        ]
      }
    ]
  },
  {
    label: 'Events',
    icon: 'pi pi-fw pi-calendar',
    items: [
      {
        label: 'Edit',
        icon: 'pi pi-fw pi-pencil',
        items: [
          {
            label: 'Save',
            icon: 'pi pi-fw pi-calendar-plus'
          },
          {
            label: 'Delete',
            icon: 'pi pi-fw pi-calendar-minus'
          }
        ]
      },
      {
        label: 'Archieve',
        icon: 'pi pi-fw pi-calendar-times',
        items: [
          {
            label: 'Remove',
            icon: 'pi pi-fw pi-calendar-minus'
          }
        ]
      }
    ]
  },
  {
    separator: true
  },
  {
    label: 'Quit',
    icon: 'pi pi-fw pi-power-off'
  }
];


const endpointsLevel = {
  init: 'https://relengapiv1.relengcorp.com/api/levels',
  others: 'https://relengapiv1.relengcorp.com/api/levelEspecific/',
  post: 'https://relengapiv1.relengcorp.com/api/createLevel',
  delete: 'https://relengapiv1.relengcorp.com/api/deleteLevel'
};

const endpointsFile = {
  init: 'https://relengapiv1.relengcorp.com/api/files',
  others: 'https://relengapiv1.relengcorp.com/api/fileEspecific/',
  post: 'https://relengapiv1.relengcorp.com/api/createFiles'
};

type DialogType = "AddLevel"|"AddFolder"|"AddFile"|"AddFileEspecific"|"RemoveLevel"|"RemoveFolder"|"RemoveFile"|"UpdateLevel"|"UpdateFile"|"UpdateFolder"|"ViewDocument"|"ViewImage"|"ViewVideo"|"ViewInfo"|"MoveFile"|"MoveLevel"|"";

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
  if(dialogParams.type === "RemoveLevel"){
    return(
      <DialogRemoveLevel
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
        //actualizar = {dialogParams.actualizar}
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
  /**
  if(dialogParams.type === "UpdateLevel"){
    return(
      <DialogUpdateLevel />) } if(dialogParams.type === "UpdateFile"){
    return(
      <DialogUpdateFile
      />
    )
  }
  if(dialogParams.type === "OpenPDF"){
    return(
      <DialogOpenPDF
      />
    )
  }
  if(dialogParams.type === "OpenVideo"){
    return(
      <DialogOpenVideo
      />
    )
  }
  if(dialogParams.type === "ViewInfo"){
    return(
      <DialogViewInfo
      />
    )
  }
  if(dialogParams.type === "MoveFile"){
    return(
      <DialogMoveFile
      />
    )
  }
  if(dialogParams.type === "MoveLevel"){
    return(
      <DialogMoveLevel
      />
    )
  }
  if(dialogParams.type === "CopiarLevel"){
    return(
      <DialogOpenVideo
      />
    )
  }
  if(dialogParams.type === "CopiarFile"){
    return(
      <DialogAddLevel
      />
    )
  }
  if(dialogParams.type === "RomoveLevel"){
    return(
      <DialogRemoveLevel
      />
    )
  }
  if(dialogParams.type === "RemoveFile"){
    return(
      <RemoveFile
      />
    )
  }
  
    */

  return (
    <>
    </>
  );
}


const OptionMenu = () => {

  const cm = useRef<any>(null);
  const cm2 = useRef<any>(null);

  const [token, setToken] = useState<UserToken|null>(null);
  const [session, loading] = useSession();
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
  const [enlaceHistory, setEnlaceHistory] = useState<EnlaceHistory[]>([{name: "Home", id:'', type:"level"}]);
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
      <div className="flex flex-col flex-grow min-h-full bg-white">
        {/**Herramienta General de la Opcion y Cabezera General*/}
        <div className="flex flex-row items-end flex-none w-full h-12 ">
          {/**Herramienta General*/}
          <SearchAdmin/>
          {/**Cabezera General*/}
          <HeaderAdmin />
        </div>
        {/**Herramientas de la opcion*/}
        <div className="flex flex-row items-center justify-between flex-none w-full h-12 ">
          <div className="flex flex-row items-center space-x-1">
            {
              enlaceHistory.map((enlace, index) => {
                return(
                  <div key={index} className="flex flex-row items-center space-x-1">
                    {
                      index!==0?
                        <span 
                          className="text-xs"
                        >
                          <ChevronRightIcon className="w-4 h-4" />
                        </span>
                        :
                          null
                    }
                    <span 
                      className="pl-2 text-xs cursor-pointer"
                      onClick={()=>changeReturnLevel(index)}
                    >
                      {enlace.name}
                    </span>
                  </div>
                );
              })
            }
          </div>
          <div className="flex">
            <div className="flex flex-row items-center flex-none h-8 px-2 space-x-6">
              {
              //isLevel && <button onClick={openAddLevel} className="flex items-center justify-center h-8 bg-opacity-30 space-x-1">
                isLevel && <button onClick={()=>openDialog("AddLevel")} className="flex items-center justify-center h-8 bg-opacity-30 space-x-1">
                <PlusCircleIcon className="w-6 h-6 text-blue-600" />
                <p className="text-sm">
                  New Level
                </p>
              </button>
              }
              {
                isFolder && <button onClick={()=>openDialog("AddFolder")} className="flex items-center justify-center h-8 bg-opacity-30 space-x-1">
                  <PlusCircleIcon className="w-6 h-6 text-green-800" />
                  <p className="text-sm">
                    New Folder
                  </p>
                </button>
              }
              {
                isFile && <button onClick={()=>openDialog("AddFile")} className="flex items-center justify-center h-8 bg-opacity-30 space-x-1">
                  <PlusCircleIcon className="w-6 h-6 text-green-600" />
                  <p className="text-sm">
                    New File
                  </p>
                </button>
              }
              {
                isFile && <button onClick={()=>openDialog("AddFileEspecific")} className="flex items-center justify-center h-8 bg-opacity-30 space-x-1">
                  <PlusCircleIcon className="w-6 h-6 text-green-600" />
                  <p className="text-sm">
                    New File Especific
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
            <div className="flex flex-row items-center flex-none hidden h-8 px-4 space-x-3">
              <button className="flex items-center justify-center w-6 h-6 bg-opacity-30">
                <ViewListIcon className="w-6 h-6 " />
              </button>
              <button className="flex items-center justify-center w-6 h-6 bg-opacity-30">
                <ViewGridIcon className="w-6 h-6 " />
              </button>
            </div>
            <div className="w-4 h-8"/>
          </div>
        </div>
        {/**Estado de la Aplicacion*/}
        <div 
          className="z-10 flex-grow w-full overflow-y-auto bg-white card pb-7" 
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
            className="flex flex-row justify-between w-full min-w-full "
          >
            <div 
              className="flex flex-row flex-wrap w-10/12 pb-8 overflow-y-auto border-t-2"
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
                    name: "Actualizar",
                    args: null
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
                  UpdateFile: (()=>{}),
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
            <div className="relative w-2/12 content">
              <div className="fixed flex flex-col min-h-full px-10 pt-5 border-2 space-y-4">
                <div className="flex flex-row items-center justify-start w-full space-x-4">
                  <div className="w-6 h-6 text-center align-middle border-2 border-black rounded-md"> 

                  </div> 
                  <div className="w-auto text-center align-middle "> 
                    Documentos
                  </div> 
                </div>
                <div className="flex flex-row items-center justify-start w-full space-x-4">
                  <div className="w-6 h-6 text-center align-middle border-2 border-black rounded-md"> 

                  </div> 
                  <div className="w-auto text-center align-middle "> 
                    Videos
                  </div> 
                </div>
                <div className="flex flex-row items-center justify-start w-full space-x-4">
                  <div className="w-6 h-6 text-center align-middle border-2 border-black rounded-md"> 

                  </div> 
                  <div className="w-auto text-center align-middle "> 
                    Imagenes
                  </div> 
                </div>
                <div className="flex flex-row items-center justify-start w-full space-x-4">
                  <div className="w-6 h-6 text-center align-middle border-2 border-black rounded-md"> 

                  </div> 
                  <div className="w-auto text-center align-middle "> 
                    Iconos
                  </div> 
                </div>
              </div>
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
        <div className="z-10 flex flex-row items-center justify-between flex-none w-full h-16 bg-gray-200">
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
      </div>
    </>
  );
}

export default OptionMenu;
