import React, {useState, Fragment} from 'react';
import useSWR from 'swr';
import SearchAdmin from '../../elements/searchs/searchAdmin';
import ButtonOptionIcon from '../../elements/buttons/ButtonOptionIcon';
import DialogLocal from '../../elements/dialogs/Dialog';
import VideoPlay from '../../elements/videos/VideoPlay';
import AllPages from '../../elements/documents/pdf/all-pages';
import AddLevel from '../../elements/forms/addLevel';
import AddFolder from '../../elements/forms/addFolder';
import AddFile from '../../elements/forms/addFile'; 
import AddVideo from '../../elements/forms/addVideo'; 
import UpdateName from '../../elements/forms/updateName'; 
import DeleteLevel from '../../elements/forms/deleteLevel'; 
import HeaderAdmin from '../../elements/headers/headerAdmin';
import {DotsHorizontalIcon} from '@heroicons/react/solid'
import Image from 'next/image';
import { useSession } from "next-auth/client"
import {SaveToken} from '../../../services/auth-header';
import type {UserToken} from '../../../services/auth-header';
import {
  SearchIcon,
  PlusCircleIcon,
  ArrowCircleUpIcon,
} from '@heroicons/react/outline';
import { 
  ChevronDownIcon,
  ChevronRightIcon,
  CloudIcon,
  DotsVerticalIcon,
  ViewGridIcon,
  ViewListIcon,
  BellIcon,
  HeartIcon,
} from '@heroicons/react/solid';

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

interface Level{
  id: number|null;
  name: string;
  imgUrl: string|null;
  description: string|null;
  slug: string|null;
  parent_id : number | null;
  files: File[];
  status: boolean;
  images: ImageLevel[]|null;
  levels: Level[];
  functionsLevelMouse: {
    ClickRight: ((id:string, name:string, parent_id:string, slug:string)=>void);
    DoubleClickRight?:((name:string, id:string, type:"level"|"file")=>void); 
    ClickLeft?:(()=>void)
  }
  functionsLevelOptions: {
    OpenLevel: ((name:string, id:string, type:"level"|"file")=>void);
    UpdateLevel: ((name:string, id:string, type:"level"|"file")=>void);
    DeleteLevel: (()=>void);
  }
  functions: [
    ClickRight:()=>void, 
    DoubleClickRight?:()=>void, 
    ClickLeft?:()=>void
  ];
  functionOther:{
    DeleteLevel: (()=>void)
  }
}

interface ImageLevel{
  format: string;
  url: string;
  name: string;
  level_id: string;
  status: string;
}

interface File{
  id: number;
  name: string;
  description: null;
  tag: null;
  icon_url: string;
  cover_url: null;
  documentType: number;
  file_url: null;
  parent_id: null;
  level_id: number;
  status: boolean;
  files: [];
  functionsFileMouse: {
    ClickRight:((name:string, id:string, type:"level"|"file")=>void); 
    DoubleClickRight?:((file:File, id:string, type:"level"|"file")=>void); 
    ClickLeft?:((name:string, id:string, type:"level"|"file")=>void)
  }
  functionsFileOptions: {
    OpenFile:any,
    OpenPDF: any,
    OpenVideo: any,
    UpdateFile: any,
    DeleteFile: any,
    DownloadFile: any,
    ViewInfoFile: any
  }
  functions: [
    ClickRight:()=>void, 
    DoubleClickRight?:()=>void, 
    ClickLeft?:()=>void
  ];
};

interface SelectLevelTemp{
  id: string;
  name: string;
  parent_id: string;
  slug: string
}

interface SelectFileTemp{
  id: string;
  name: string;
  parent_id: string;
  slug: string
}

interface Data{
  response: Response|null;
  functionsLevel2:{
    SelectLevel: any;
    OpenLevel: ((name:string, id:string, type:"level"|"file")=>void);
    AddLevel: ((name:string, id:string, type:"level"|"file")=>void);
    AddFolder: ((name:string, id:string, type:"level"|"file")=>void);
    UpdateLevel: (()=>void);
    DeleteLevel: (()=>void);
  }

  functionLevel:(name:string, id:string, type:"level"|"file")=>void;
  /**
   * funcion view Agregar
   * funcion view Actualizar
   * funcion de  abrir
   * funcion de descargar
   * funcion view info
   * funcion favorito
   * funcion send to chat
   * function view get link
   * function view compartir
   * function view Renombrar
   * function view Mover
   * function view Copy
   * function view remove
   */
  functionsFile2:{
    SelectFile: ((name:string, id:string, type:"level"|"file")=>void);
    OpenFile:((file:File, id:string, type:"level"|"file")=>void);
    OpenPDF: ((filedata:File)=>void);
    OpenVideo: ((filedata:File)=>void);
    AddFile: (()=>void);
    UpdateFile: (()=>void);
    DeleteFile: (()=>void);
    DownloadFile: (()=>void);
    ViewInfoFile: (()=>void);
  }

  functionFile:[
    (file:File, id:string, type:"level"|"file")=>void,
    (file:File, id:string, type:"level"|"file")=>void,
    (file:File, id:string, type:"level"|"file")=>void,
    (file:File, id:string, type:"level"|"file")=>void,
    (file:File, id:string, type:"level"|"file")=>void,
    (file:File, id:string, type:"level"|"file")=>void,
  ]
  functionOthers: {
    functionViewDelete: (()=>void);
    functionDelete: (()=>void);
  }
}

interface Response{
  status: string;
  message: string;
  files: File[];
  levels: Level[];
}

interface EnlaceHistory{
  name: string;
  id: string;
  type: "level"|"file"
};
interface Enlace{
  endpoint: string;
  id: string;
  type: "level"|"file";
};

let timer:NodeJS.Timeout;
export function EventClick(event: React.MouseEvent<HTMLButtonElement>, ClickRight:()=>void):void ;
export function EventClick(event: React.MouseEvent<HTMLButtonElement>, ClickRight:()=>void, DoubleClickRight?:()=>void):void ;
export function EventClick(event: React.MouseEvent<HTMLButtonElement>, ClickRight:()=>void, DoubleClickRight?:()=>void, ClickLeft?:()=>void):void ;
export function EventClick(event: React.MouseEvent<HTMLButtonElement>, ClickRight:()=>void, DoubleClickRight?:()=>void, ClickLeft?:()=>void):void {
  event.preventDefault();
  if(ClickLeft!==undefined){
    if(event.button===2){ 
      ClickLeft();
    }
  }
  if(DoubleClickRight!==undefined){
    clearTimeout(timer);
    if(event.detail===1){
      timer = setTimeout(ClickRight, 100);
    }
    else if(event.detail===2){
      DoubleClickRight();
    }
  }
  else{
    if(event.button===0){
      ClickRight();
    }
  }
}


const ButtonLevel:React.FC<Level> = ({name, functions, functionsLevelOptions, functionsLevelMouse, functionOther}: Level) => {
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  return (
    <button 
      onClick={(event) => EventClick(event, ...functions)}
      onContextMenu={(event) => EventClick(event, ...functions)} 
      className="relative flex flex-col items-center justify-center w-48 h-48 mt-6 ml-6 bg-gray-100 group rounded-xl ring-gray-200 ring-2 hover:ring-4 focus:ring-4 focus:ring-blue-400 focus:outline-none"
      ref={buttonRef}
    >
      <div className="w-full py-5 h-4/5">
        <div className="relative w-full h-full ">
          <Image src="/folder/fDarkGray.svg" alt="Folder logo" layout="fill" objectFit="contain" />
        </div>
      </div>
      <div className="relative flex items-center justify-center w-11/12 rounded-xl h-1/5">
        <p className="text-xs font-medium text-center text-gray-600 truncate">
          {name}
        </p>
        <ButtonOptionIcon 
          RefButton={buttonRef} 
          functionsLevelOptions={functionsLevelOptions}
        />
      </div>
    </button>
  );
};

const ButtonFile:React.FC<File> = ({name, documentType, functions, functionsFileOptions}: File) => {
  let srcImage = ""; 
  switch(documentType){
    //0: carpeta iconos
    case 0:
      srcImage="/folder/fYellow.svg" ;
    break;
    //1: carpeta contenedora
    case 1:
      srcImage="/folder/fDarkBlue.svg" ;
    break;
    //2: documento
    case 2:
      srcImage="/file/pdf.svg" ;
    break;
    //3: video
    case 3:
      srcImage="/file/multimedia.svg" ;
    break;
    //4: modelo 3d
    case 4:
      srcImage="/file/modelado-3d.svg" ;
    break;
    //5: imagen
    case 5:
      srcImage="/file/imagen.svg" ;
    break;
    //default: carpeta contenedora
    default:
      srcImage="/folder/fYellow.svg" ;
    break;
  }
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  return (
    <button 
      onClick={(event) => EventClick(event, ...functions)}
      onContextMenu={(event) => EventClick(event, ...functions)} 
      className="flex flex-col items-center justify-center w-48 h-48 mt-6 ml-6 bg-gray-100 rounded-xl ring-gray-200 ring-2 hover:ring-4 focus:ring-4 focus:ring-blue-400 focus:outline-none group"
      ref={buttonRef}
    >
      <div className="w-full py-5 h-4/5">
        <div className="relative w-full h-full ">
          <Image src={srcImage} alt="Folder logo" layout="fill" objectFit="contain" />
        </div>
      </div>
      <div className="relative flex items-center justify-center w-11/12 rounded-xl h-1/5">
        <p className="text-xs font-medium text-center text-gray-600 truncate">
          {name}
        </p>
        <ButtonOptionIcon 
          RefButton={buttonRef} 
          functionsFileOptions={functionsFileOptions}
        />
      </div>
    </button>
  );
};

//file
//parentid
//documentType
//levelid

async function fetcher(url:string, idFile:string, type:"level"|"file", token:any):Promise<Response>{
  const settings = {
    method: "GET",
    headers: {
      Authorization: "Bearer "+token.accessToken,
    },
  };
  try{
    url = url + idFile;
    const levelsData = await fetch(url, settings);
    const respuesta= await levelsData.json();
    let files:File[] = respuesta.data[0].files;
    let levels:Level[] = [];
    if(type === "level"){
      levels = respuesta.data[0].levels
    }
    if(idFile === ""){
      levels = respuesta.data;
      files = [];
    }
    const response:Response = {
      status: respuesta.status,
      message: respuesta.message,
      files: files,
      levels: levels,
    }
    console.log(response);
    return response;
  }
  catch(error){
    console.log(error);
    return {
      status: "errorr",
      message: "error",
      files: [],
      levels: [],
    };
  }
}

const Datas:React.FC<Data> = ({response, functionsLevel2, functionLevel, functionsFile2, functionFile, functionOthers}:Data) => {
  if(!response) return <p>Loading...</p>
    return (
      <>
        {
          response?
          response.levels.map((level:Level, index:number)=>(
            <ButtonLevel 
              key={index} 
              id={level.id}
              name={level.name} 
              imgUrl={level.imgUrl}
              description={level.description}
              slug={level.slug}
              parent_id={level.parent_id} 
              files={level.files}
              status={level.status}
              images={level.images}
              levels={level.levels}
              functionsLevelMouse={{
                ClickRight:functionsLevel2.SelectLevel,
                DoubleClickRight:functionsLevel2.OpenLevel, 
                ClickLeft:functionsLevel2.UpdateLevel, 
              }}
              functionsLevelOptions={{
                OpenLevel: functionsLevel2.OpenLevel,
                UpdateLevel:functionsLevel2.UpdateLevel, 
                DeleteLevel:functionsLevel2.DeleteLevel 
              }}
              functions={[()=>functionsLevel2.SelectLevel(level.id, level.name, level.parent_id,level.slug),()=>functionLevel(level.name, ""+level.id, "level")]}
              functionOther={{DeleteLevel: functionOthers.functionDelete}}
            />
          ))
          :
            null
        }
        {
          response?
          response.files.map((file:File, index:number)=>(
            <ButtonFile 
              key={index} 
              id={file.id}
              name={file.name}
              description={file.description}
              tag={file.tag} icon_url= {file.icon_url}
              cover_url= {file.cover_url}
              documentType= {file.documentType}
              file_url= {file.file_url}
              parent_id= {file.parent_id}
              level_id= {file.level_id}
              status= {file.status} files= {file.files}
              functionsFileMouse={{
                ClickRight:functionsFile2.SelectFile,
                DoubleClickRight:functionsFile2.OpenFile, 
                ClickLeft:functionsFile2.SelectFile, 
              }}
              functionsFileOptions={{
                OpenFile:functionsFile2.OpenFile,
                OpenPDF: functionsFile2.OpenPDF,
                OpenVideo: functionsFile2.OpenVideo,
                UpdateFile: functionsFile2.UpdateFile,
                DeleteFile: functionsFile2.DeleteFile,
                DownloadFile: functionsFile2.DownloadFile,
                ViewInfoFile: functionsFile2.ViewInfoFile
              }}
              functions={[()=>{},()=>functionFile[file.documentType](file, ""+file.id, "file")]}
            />
          )) :
            null
        }
      </>
    );
};

const optionMenu = () => {
  const [token, setToken] = useState<UserToken|null>(null);
  const [session, loading] = useSession();
  const tokenSave = new SaveToken();
  React.useEffect(() => {
    setToken(token);
  }, []);
  const [endpoint, setEndpoint] = useState(endpointsLevel.init);
  const [id, setId] = useState("");
  const [type, setType] = useState<"level"|"file">("level");
  const [enlace, setEnlace] = useState<Enlace>({
    endpoint: endpoint,
    id: id,
    type: type
  });
  const [newLevel, setNewLevel] = useState<string>("");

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
  /**Funcion de Abrir Dialog*/ const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isOpenFile, setIsOpenFile] = useState<boolean>(false);
  const [isLevel, setIsLevel] = useState<boolean>(true);
  const [isFolder, setIsFolder] = useState<boolean>(false);
  const [isFile, setIsFile] = useState<boolean>(false);

  React.useEffect(() => {
    setIsFolder(enlaceHistory.length!==1);
    setIsFile(enlaceHistory[enlaceHistory.length-1].type==="file");
  }, [enlaceHistory]);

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

  const [levelCurrentSelected, setLevelCurrentSelected] = useState<SelectLevelTemp>({id: "", name: "", parent_id:"", slug:""});
  const [fileCurrentSelected, setFileCurrentSelected] = useState<SelectFileTemp>({id: "", name: "", parent_id:"", slug:""});
  /**
   * Selecciona los datos del Objeto seleccionado
   */
  const SelectCurrentLevel = (id: string,name: string, parent_id:string, slug:string) => {
    console.log("seleccionado");
    setLevelCurrentSelected({id:id, name:name,parent_id:parent_id, slug:""})

  }

  const SelectCurrentFile = (id: string,name: string, parent_id:string) => {
    setFileCurrentSelected({id:id, name:name,parent_id:parent_id, slug:""})
  }

  /**
   * Doble click a level seleccionado
   */

  const changeAddLevel= async(name: string, id: string, type: "level"|"file")=> {
    let endpoint:string = endpointsLevel.init;
    setEnlaceHistory([...enlaceHistory, {name:name,id:id, type:type}]);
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

  /**
   * Doble click a folder seleccionado
   */
  const changeAddFile= async(file:File, id: string, type: "level"|"file")=> {
    let endpoint:string = endpointsLevel.init;
    setEnlaceHistory([...enlaceHistory, {name:file.name,id:id, type:type}]);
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

  const openVideo= (filedata:File) => {
    setURLVideo(""+filedata.file_url);
    setDialogState(true);
  }
  const [URLVideo, setURLVideo] = useState<string>("");
  const [dialogState, setDialogState] = useState<boolean>(false);
  const dialogClose = () => {
    setDialogState(false);
  }

  const openPDF= (filedata:File) => {
    setURLpdf(""+filedata.file_url);
    setDialogStatePDF(true);
  }
  const [URLpdf, setURLpdf] = useState<string>("");
  const [dialogStatePDF, setDialogStatePDF] = useState<boolean>(false);
  const dialogClosePDF = () => {
    setDialogStatePDF(false);
  }

  const openAddLevel= () => {
    setDialogStateAddLevel(true);
  }
  const [dialogStateAddLevel, setDialogStateAddLevel] = useState<boolean>(false);
  const dialogCloseAddLevel = () => {
    setDialogStateAddLevel(false);
  }

  const openAddFolder= () => {
    setDialogStateAddFolder(true);
  }
  const [dialogStateAddFolder, setDialogStateAddFolder] = useState<boolean>(false);
  const dialogCloseAddFolder = () => {
    setDialogStateAddFolder(false);
  }

  const openAddDocument= () => {
    setDialogStateAddDocument(true);
  }
  const [dialogStateAddDocument, setDialogStateAddDocument] = useState<boolean>(false);
  const dialogCloseAddDocument = () => {
    setDialogStateAddDocument(false);
  }

  /**
   * UpdateLevel
   */

  const openUpdateNameLevel= () => {
    setDialogStateUpdateNameLevel(true);
  }
  const [dialogStateUpdateNameLevel, setDialogStateUpdateNameLevel] = useState<boolean>(false);
  const dialogCloseUpdateNameLevel= () => {
    setDialogStateUpdateNameLevel(false);
  }

  /**
   * DeleteLevel
   */

  const openDeleteLevel = () => {
    setDialogStateDeleteLevel(true);
  }
  const [dialogStateDeleteLevel, setDialogStateDeleteLevel] = useState<boolean>(false);
  const dialogCloseDeleteLevel= () => {
    setDialogStateDeleteLevel(false);
  }

  /**
   * UpdateFile
   */

  const openUpdateNameFile= () => {
    setDialogStateUpdateNameFile(true);
  }
  const [dialogStateUpdateNameFile, setDialogStateUpdateNameFile] = useState<boolean>(false);
  const dialogCloseUpdateNameFile= () => {
    setDialogStateUpdateNameFile(false);
  }

  /**
   * DeleteLevel
   */

  const openDeleteFile = () => {
    setDialogStateDeleteFile(true);
  }
  const [dialogStateDeleteFile, setDialogStateDeleteFile] = useState<boolean>(false);
  const dialogCloseDeleteFile= () => {
    setDialogStateDeleteFile(false);
  }


  const openAddVideo= () => {
    setDialogStateAddVideo(true);
  }
  const [dialogStateAddVideo, setDialogStateAddVideo] = useState<boolean>(false);
  const dialogCloseAddVideo = () => {
    setDialogStateAddVideo(false);
  }

  return (
    <>
      {/**
        * Dialog View Pdf
        */}
      <DialogLocal open={dialogStatePDF} onClose={dialogClosePDF}>
        <AllPages pdf={URLpdf}/>
      </DialogLocal>
      {/**
        * Dialog View Video
        */}
      <DialogLocal open={dialogState} onClose={dialogClose}>
        <VideoPlay src={URLVideo}/>
      </DialogLocal>
      {/**
        * Dialog View AddLevel
        */}
      <DialogLocal open={dialogStateAddLevel} onClose={dialogCloseAddLevel}>
        <AddLevel onclose={dialogCloseAddLevel} parentId={enlaceHistory[enlaceHistory.length-1].id} endpoint={endpointsLevel.post} token={session}/>
      </DialogLocal>
      {/**
        * Dialog View AddFolder
        */}
      <DialogLocal open={dialogStateAddFolder} onClose={dialogCloseAddFolder}>
        <AddFolder 
          onclose={dialogCloseAddFolder} 
          levelId={enlaceHistory[enlaceHistory.length-1].type === "level"?enlaceHistory[enlaceHistory.length-1].id:null} 
          parentId={enlaceHistory[enlaceHistory.length-1].type === "file"?enlaceHistory[enlaceHistory.length-1].id:null} 
          endpoint={endpointsFile.post} 
          token={session}
        />
      </DialogLocal>
      {/**
        * Dialog View AddFile
        */}
      <DialogLocal open={dialogStateAddDocument} onClose={dialogCloseAddDocument}>
        <AddFile onclose={dialogCloseAddDocument} parentId={enlaceHistory[enlaceHistory.length-1].id}  token={session} />
      {/**
        * Dialog View AddVideo
        */}
      </DialogLocal>
      <DialogLocal open={dialogStateAddVideo} onClose={dialogCloseAddVideo}>
        <AddVideo />
      </DialogLocal>
      {/**
        * Dialog View UpdateNameLevel
        */}
      <DialogLocal open={dialogStateUpdateNameLevel} onClose={dialogCloseUpdateNameLevel}>
        <UpdateName onclose={dialogCloseAddLevel} parentId={enlaceHistory[enlaceHistory.length-1].id} endpoint={endpointsLevel.post} token={session}/>
      </DialogLocal>
      {/**
        * Dialog View AddLevel
        */}
      <DialogLocal open={dialogStateDeleteLevel} onClose={dialogCloseDeleteLevel}>
        <DeleteLevel onclose={dialogCloseAddLevel} id={levelCurrentSelected.id} name={levelCurrentSelected.name} endpoint={endpointsLevel.delete} token={session}/>
      </DialogLocal>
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
              {isLevel && <button onClick={openAddLevel} className="flex items-center justify-center h-8 bg-opacity-30 space-x-1">
                <PlusCircleIcon className="w-6 h-6 text-blue-600" />
                <p className="text-sm">
                  New Level
                </p>
              </button>
              }
              {
                isFolder && <button onClick={openAddFolder} className="flex items-center justify-center h-8 bg-opacity-30 space-x-1">
                  <PlusCircleIcon className="w-6 h-6 text-green-800" />
                  <p className="text-sm">
                    New Folder
                  </p>
                </button>
              }
              {
                isFile && <button onClick={openAddDocument} className="flex items-center justify-center h-8 bg-opacity-30 space-x-1">
                  <PlusCircleIcon className="w-6 h-6 text-green-600" />
                  <p className="text-sm">
                    New File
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
        <div className="flex-grow w-full overflow-y-auto bg-white pb-7">
          {/**Aplicacion Vacia*/}
          <div className="flex items-center justify-center hidden w-full h-full ">
            <div className="flex flex-col items-center justify-center w-56 h-56 text-gray-200 space-y-4 rounded-xl">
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
                functionsLevel2={{
                  SelectLevel: (SelectCurrentLevel),
                  OpenLevel: (changeAddLevel),
                  AddLevel: (openAddLevel),
                  AddFolder: (openAddFolder),
                  UpdateLevel: (openUpdateNameLevel),
                  DeleteLevel: (openDeleteLevel)
                }}
                functionsFile2={{
                  SelectFile: (()=>console.log),
                  OpenFile: (changeAddFile),
                  OpenPDF: (openPDF),
                  OpenVideo: (openVideo),
                  AddFile: (openAddDocument),
                  UpdateFile: (openUpdateNameFile),
                  DeleteFile: (openDeleteFile),
                  DownloadFile: (()=>console.log),
                  ViewInfoFile: (()=>console.log)
                }}
                functionLevel={changeAddLevel} 
                functionFile={[changeAddFile,changeAddFile,openPDF,openVideo,changeAddFile,changeAddFile]}
                functionOthers={{functionViewDelete:(()=>console.log("hkhjkhkhkjl")),functionDelete: (()=>console.log("laksjdflkaqsjdflkaj1"))}}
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

export default optionMenu;
