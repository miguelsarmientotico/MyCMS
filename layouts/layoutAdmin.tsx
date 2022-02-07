import React, {useState, Fragment} from 'react';
import useSWR from 'swr';
import {Dialog} from '@headlessui/react';
import DialogLocal from '../components/elements/dialogs/Dialog';
import VideoPlay from '../components/elements/videos/VideoPlay';
import AllPages from '../components/elements/documents/pdf/all-pages';
import AddLevel from '../components/elements/forms/addLevel';
import AddFolder from '../components/elements/forms/addFolder';
import AddDocument from '../components/elements/forms/addDocument';
import AddFile from '../components/elements/forms/addFile';
import AddVideo from '../components/elements/forms/addVideo';
import {BriefcaseIcon, DotsHorizontalIcon} from '@heroicons/react/solid'
import Link from 'next/link';
import Head from 'next/head';
import Image from 'next/image';
import { useSession } from "next-auth/client"
import {SaveToken} from './../services/auth-header';
import type {UserToken} from './../services/auth-header';
import { Popover, Transition } from '@headlessui/react';
import {
  BookmarkAltIcon,
  CalendarIcon,
  ChartBarIcon,
  CursorClickIcon,
  MenuIcon,
  PhoneIcon,
  PlayIcon,
  RefreshIcon,
  ShieldCheckIcon,
  SupportIcon,
  XIcon,
  UserCircleIcon,
  SearchIcon,
  PlusCircleIcon,
  ArrowCircleUpIcon,
  ClockIcon, TrashIcon,
} from '@heroicons/react/outline';
import { 
  FolderIcon,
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
  init: 'https://services-mlpantapaccay.manualinteractivo.com/api/levels',
  others: 'https://services-mlpantapaccay.manualinteractivo.com/api/levelEspecific/',
  post: 'https://services-mlpantapaccay.manualinteractivo.com/api/createLevel'
};

const endpointsFile = {
  init: 'https://services-mlpantapaccay.manualinteractivo.com/api/files',
  others: 'https://services-mlpantapaccay.manualinteractivo.com/api/fileEspecific/',
  post: 'https://services-mlpantapaccay.manualinteractivo.com/api/createLevel'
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
  functions: [
    ClickRight:()=>void, 
    DoubleClickRight?:()=>void, 
    ClickLeft?:()=>void
  ];
}
interface ImageLevel{
  format: string;
  url: string;
  name: string;
  level_id: string;
  status: string;
}
interface ImageLevelLoad extends ImageLevel{
  id:number;
}
interface ImageLevelSave extends ImageLevel{
  base64:string;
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
  functions: [
    ClickRight:()=>void, 
    DoubleClickRight?:()=>void, 
    ClickLeft?:()=>void
  ];
};

interface Data{
  response: Response|null;
  functionLevel:(name:string, id:string, type:"level"|"file")=>void;
  functionFile:[
    (file:File, id:string, type:"level"|"file")=>void,
    (file:File, id:string, type:"level"|"file")=>void,
    (file:File, id:string, type:"level"|"file")=>void,
    (file:File, id:string, type:"level"|"file")=>void,
    (file:File, id:string, type:"level"|"file")=>void,
    (file:File, id:string, type:"level"|"file")=>void,
  ]
}
interface FilesFunctions{
  functionFileTypeFolder:     (name:string, id:string, type:"level"|"file")=>void;
  functionFileTypeDocument:   (name:string, id:string, type:"level"|"file")=>void;
  functionFileTypeVideo:      (name:string, id:string, type:"level"|"file")=>void;
  functionFileTypeModelo3D:   (name:string, id:string, type:"level"|"file")=>void;
  functionFileTypeImage:      (name:string, id:string, type:"level"|"file")=>void;
  functionFileTypeFolderIcons:(name:string, id:string, type:"level"|"file")=>void;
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

interface LayoutProps{
  children: React.ReactNode
}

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


const ButtonLevel:React.FC<Level> = ({name, functions}: Level) => {
  return (
    <button 
      onClick={(event) => EventClick(event, ...functions)}
      onContextMenu={(event) => EventClick(event, ...functions)} 
      className="flex flex-col items-center justify-center w-48 h-48 mt-6 ml-6 bg-gray-100 rounded-xl ring-gray-200 ring-2 hover:ring-4 focus:ring-4 focus:ring-blue-400 focus:outline-none group"
    >
      <div className="w-full py-5 h-4/5">
        <div className="relative w-full h-full ">
          <Image src="/folder/fDarkGray.svg" alt="Folder logo" layout="fill" objectFit="contain" />
        </div>
      </div>
      <div className="relative flex items-center justify-center w-full h-1/5">
        <p className="text-xs font-medium text-center text-gray-600 ">
          {name}
        </p>
        <DotsHorizontalIcon className="absolute invisible w-6 text-gray-500 group-hover:visible right-4" />
      </div>
    </button>
  );
};

const ButtonFile:React.FC<File> = ({name, documentType, functions}: File) => {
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

  return (
    <button 
      onClick={(event) => EventClick(event, ...functions)}
      onContextMenu={(event) => EventClick(event, ...functions)} 
      className="flex flex-col items-center justify-center w-48 h-48 mt-6 ml-6 bg-gray-100 rounded-xl ring-gray-200 ring-2 hover:ring-4 focus:ring-4 focus:ring-blue-400 focus:outline-none group"
    >
      <div className="w-full py-5 h-4/5">
        <div className="relative w-full h-full ">
          <Image src={srcImage} alt="Folder logo" layout="fill" objectFit="contain" />
        </div>
      </div>
      <div className="relative flex items-center justify-center w-full h-1/5">
        <p className="text-xs font-medium text-center text-gray-600 ">
          {name}
        </p>
        <DotsHorizontalIcon className="absolute invisible w-6 text-gray-500 group-hover:visible right-4" />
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

const Datas:React.FC<Data> = ({response, functionLevel, functionFile}:Data) => {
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
              functions={[()=>{},()=>functionLevel(level.name, ""+level.id, "level")]}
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
                status= {file.status}
                files= {file.files}
                functions={[()=>{},()=>functionFile[file.documentType](file, ""+file.id, "file")]}
              />
          ))
          :
            null
        }
      </>
    );
};

const Layout:React.FunctionComponent<LayoutProps> = ({children}) => {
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
    setIsLevel(enlaceHistory[enlaceHistory.length-1].type==="level"||enlaceHistory.length===1)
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
  const [dialogState, setDialogState] = React.useState<boolean>(false);
  const dialogClose = () => {
    setDialogState(false);
  }

  const openPDF= (filedata:File) => {
    setURLpdf(""+filedata.file_url);
    setDialogStatePDF(true);
  }
  const [URLpdf, setURLpdf] = useState<string>("");
  const [dialogStatePDF, setDialogStatePDF] = React.useState<boolean>(false);
  const dialogClosePDF = () => {
    setDialogStatePDF(false);
  }

  const openAddLevel= () => {
    setDialogStateAddLevel(true);
  }
  const [dialogStateAddLevel, setDialogStateAddLevel] = React.useState<boolean>(false);
  const dialogCloseAddLevel = () => {
    setDialogStateAddLevel(false);
  }

  const openAddFolder= () => {
    setDialogStateAddFolder(true);
  }
  const [dialogStateAddFolder, setDialogStateAddFolder] = React.useState<boolean>(false);
  const dialogCloseAddFolder = () => {
    setDialogStateAddFolder(false);
  }

  const openAddDocument= () => {
    setDialogStateAddDocument(true);
  }
  const [dialogStateAddDocument, setDialogStateAddDocument] = React.useState<boolean>(false);
  const dialogCloseAddDocument = () => {
    setDialogStateAddDocument(false);
  }

  const openAddVideo= () => {
    setDialogStateAddVideo(true);
  }
  const [dialogStateAddVideo, setDialogStateAddVideo] = React.useState<boolean>(false);
  const dialogCloseAddVideo = () => {
    setDialogStateAddVideo(false);
  }

  return (
    <>
      <Head>
        <title>Admin</title>
        <meta name="description" content="Admin" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="relative ">
        {/**Ventana Entera*/}
        <div className="flex flex-row max-h-screen min-w-full min-h-screen bg-blue-300 opacity-80">
          <DialogLocal open={dialogStatePDF} onClose={dialogClosePDF}>
            <AllPages pdf={URLpdf}/>
          </DialogLocal>
          <DialogLocal open={dialogState} onClose={dialogClose}>
            <VideoPlay src={URLVideo}/>
          </DialogLocal>

          <DialogLocal open={dialogStateAddLevel} onClose={dialogCloseAddLevel}>
            <AddLevel onclose={dialogCloseAddLevel} parentId={enlaceHistory[enlaceHistory.length-1].id} endpoint={endpointsLevel.post} token={session}/>
          </DialogLocal>
          <DialogLocal open={dialogStateAddFolder} onClose={dialogCloseAddFolder}>
          </DialogLocal>
          <DialogLocal open={dialogStateAddDocument} onClose={dialogCloseAddDocument}>
            <AddFile onclose={dialogCloseAddDocument} parentId={enlaceHistory[enlaceHistory.length-1].id}  token={session} />
          </DialogLocal>
          <DialogLocal open={dialogStateAddVideo} onClose={dialogCloseAddVideo}>
            <AddVideo />
          </DialogLocal>
          
          {/**Primera Columna
            * Aplicacion
            */}
          <div className="flex flex-col flex-none w-16 min-h-full bg-gray-900">
            {/**Logo de la Aplicacion*/}
            <div className="flex-none w-full p-3 h-14">
              <div className="relative w-full h-full">
                <Image src="/logoTemp3.svg" alt="icon" layout="fill" objectFit="cover" />
              </div>
            </div>
            {/**Secciones de la Aplicacion*/}
            <nav className="flex-grow w-full px-2 py-1 space-y-2">
              <button className="flex items-center justify-center w-full h-12 bg-black border-2 border-black rounded-md">
                <FolderIcon className="w-full text-gray-500" />
              </button>
            </nav>
            {/**Estado de la Aplicacion*/}
            <div className="flex-none w-full h-16 ">
            </div>
          </div>
          {/**Segunda Columna
            * Seccion
            */}
          <div className="flex flex-col flex-none w-64 min-h-full bg-gray-200">
            {/**Nombre de la Seccion*/}
            <div className="flex items-center flex-none w-full h-16 pl-3 placeholder-gray-400 ">
              <span className="text-lg antialiased font-semibold tracking-wider font-nunito">
                My Files
              </span>
            </div>
            {/**Opciones de la Seccion*/}
            <div className="flex-grow w-full px-2 text-xs uppercase space-y-1">
              <div>
                <span className="flex items-center w-full h-8 text-nunito">
                  File Manager
                </span>
                <nav className="w-full space-y-1">
                  <button className="flex flex-row items-center w-full h-8 px-2 rounded text-nunito space-x-1">
                    <ChevronRightIcon className="h-4" />
                    <CloudIcon className="h-6 " />
                    <span>
                      Cloud Drive
                    </span>
                  </button>
                  <button className="flex flex-row items-center w-full h-8 px-2 rounded text-nunito space-x-1">
                    <ChevronRightIcon className="invisible h-4" />
                    <ClockIcon className="h-6 " />
                    <span>
                      Recents
                    </span>
                  </button>
                  <button className="flex flex-row items-center w-full h-8 px-2 rounded text-nunito space-x-1">
                    <ChevronRightIcon className="invisible h-4" />
                    <TrashIcon className="h-6 " />
                    <span>
                      Trash 
                    </span>
                  </button>
                </nav>
              </div>
            </div>
            {/**Estado de la Seccion*/}
            <div className="flex-none w-full h-20 ">
            </div>
          </div>
          {/**Tercera Columna
            * Opcion
            */}
          <div className="flex flex-col flex-grow min-h-full bg-white">
            {/**Herramienta General de la Opcion y Cabezera General*/}
            <div className="flex flex-row items-end flex-none w-full h-12 ">
              {/**Herramienta General*/}
              <div className="flex justify-center flex-grow">
                {/**Search*/}
                <div className="flex items-center w-2/6 h-8 bg-gray-200 rounded-3xl">
                  <SearchIcon className="h-5 px-4 text-gray-400" />
                  <input
                    className="flex-grow h-full text-xs bg-gray-200 rounded-l-none rounded-r-3xl focus:outline-none"
                    type="text"
                    placeholder="Search"
                  />
                </div>
              </div> {/**Cabezera General*/}
              <div className="flex flex-row flex-none h-8 pr-4 space-x-5">
                <button className="flex items-center justify-center w-8 h-8 bg-opacity-30">
                  <BellIcon className="w-6 h-6 text-yellow-400" />
                </button>
                <button className="flex items-center justify-center w-8 h-8 bg-opacity-30">
                  <DotsVerticalIcon className="w-6 h-6 " />
                </button>
                <button className="flex items-center justify-center w-8 h-8 bg-opacity-30">
                  <DotsVerticalIcon className="w-5 h-5 " />
                </button>
              </div>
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
                    <PlusCircleIcon className="w-6 h-6 text-ant-blue-900" />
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
                    <ChevronDownIcon className="w-4 h-4 text-ant-blue-900" />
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
              <div className="flex flex-row justify-between w-full min-w-full ">
                <div className="flex flex-row flex-wrap w-10/12 overflow-y-auto border-t-2">
                  <Datas 
                    response={issues} 
                    functionLevel={changeAddLevel} 
                    functionFile={[changeAddFile,changeAddFile,openPDF,openVideo,changeAddFile,changeAddFile]}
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
            <div className="flex flex-row items-center justify-between flex-none w-full h-16 bg-gray-200">
              <span className="text-xs pl-7">
                Cloud Drive
              </span>
              <div className="flex">
                <div className="flex flex-row items-center flex-none h-8 px-2 space-x-6">
                  <button className="flex items-center justify-center h-8 space-x-1">
                    <PlusCircleIcon className="w-6 h-6 text-ant-blue-900" />
                    <p className="text-sm">
                      New Folder
                    </p>
                  </button>
                  <button className="flex items-center justify-center h-8 space-x-1">
                    <ArrowCircleUpIcon className="w-6 h-6 text-blue-500" />
                    <p className="text-sm">
                      Upload...
                    </p>
                    <ChevronDownIcon className="w-4 h-4 text-ant-blue-900" />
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
        </div>
      </main>
    </>
  )
}


export default Layout;

