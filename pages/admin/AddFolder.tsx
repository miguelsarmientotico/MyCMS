import React, {useState, Fragment} from 'react';
import useSWR from 'swr';
import Image from 'next/image';
import {Dialog} from '@headlessui/react';
import {Transition } from '@headlessui/react'
import {BriefcaseIcon, DotsHorizontalIcon} from '@heroicons/react/solid'
import adminLayout from '../../layouts/adminLayout';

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

interface ImageLevel{
  base64: string;
  format: string;
  url: string;
  name: string;
  level_id: string;
  status: string;
}

interface Nivel{
  id: number|null;
  name: string;
  parent_id : number | null;
  functions: [
    ClickRight:()=>void, 
    DoubleClickRight?:()=>void, 
    ClickLeft?:()=>void
  ];
  levels: Nivel[];
}

interface Response{
  status: string;
  message: string;
  files: File[];
  data: Nivel[];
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

interface EnlaceHistory{
  name: string;
  id: string;
  type: "level"|"file"
};

interface Response{
  status: string;
  message: string;
  files: File[];
  data: Nivel[];
}
interface Level{
  response: Response|null;
  functionA:(name:string, id:string, type:"level"|"file")=>void;
}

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


const ButtonLevel:React.FC<Nivel> = ({name, functions}: Nivel) => {
  return (
    <button 
      onClick={(event) => EventClick(event, ...functions)}
      onContextMenu={(event) => EventClick(event, ...functions)} 
      className="flex flex-col items-center justify-center w-48 h-48 mb-4 mr-4 bg-gray-100 rounded-lg ring-gray-200 ring-2 hover:ring-4 focus:ring-4 focus:ring-blue-400 focus:outline-none group"
    >
      <div className="w-full py-5 h-4/5">
        <div className="relative w-full h-full ">
          <Image src="/folder/fYellow.svg" alt="Folder logo" layout="fill" objectFit="contain" />
        </div>
      </div>
      <div className="relative flex items-center justify-center w-full h-1/5">
        <p className="text-lg font-medium text-center text-gray-600 ">
          {name}
        </p>
        <DotsHorizontalIcon className="absolute invisible w-6 text-gray-500 group-hover:visible right-4" />
      </div>
    </button>
  );
};

const ButtonFile:React.FC<Nivel> = ({name, functions}: Nivel) => {
  return (
    <button 
      onClick={(event) => EventClick(event, ...functions)}
      onContextMenu={(event) => EventClick(event, ...functions)} 
      className="flex flex-col items-center justify-center w-48 h-48 mb-4 mr-4 bg-gray-100 rounded-lg ring-gray-200 ring-2 hover:ring-4 focus:ring-4 focus:ring-blue-400 focus:outline-none group"
    >
      <div className="w-full py-5 h-4/5">
        <div className="relative w-full h-full ">
          <Image src="/folder/fOrange.svg" alt="Folder logo" layout="fill" objectFit="contain" />
        </div>
      </div>
      <div className="relative flex items-center justify-center w-full h-1/5">
        <p className="text-lg font-medium text-center text-gray-600 ">
          {name}
        </p>
        <DotsHorizontalIcon className="absolute invisible w-6 text-gray-500 group-hover:visible right-4" />
      </div>
    </button>
  );
};

async function postLevel(name:string, parentId:string){
  const settings = {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({name:name, parent_id:parentId})
  };
  try{
    const levelsData = await fetch(endpointsLevel.post, settings);
    const respuesta= await levelsData.json();
    return {
      props:{
        data: respuesta.data,
      },
    };
  }
  catch(error){
    console.log("error");
  }
}

async function fetcher(url:string, idFile:string, type:"level"|"file"):Promise<Response>{
  const settings = {
    method: 'GET',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
  };
  try{
    url = url + idFile;
    const levelsData = await fetch(url, settings);
    const respuesta= await levelsData.json();
    let files:File[] = respuesta.data[0].files;
    let levels:Nivel[] = [];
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
      data: levels,
    }
    return response;
  }
  catch(error){
    return {
      status: "errorr",
      message: "error",
      files: [],
      data: [],
    };
  }
}


const Levels:React.FC<Level> = ({response, functionA}:Level) => {
  if(!response) return <p>Loading...</p>
  return (
    <>
      {
        response?
        response.data.map((nivel:Nivel, index:number)=>(
          <ButtonLevel 
            key={index} 
            id={nivel.id}
            name={nivel.name} 
            parent_id={nivel.parent_id} 
            functions={[()=>{},()=>functionA(nivel.name, ""+nivel.id, "level")]}
            levels={nivel.levels}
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
            parent_id={file.parent_id} 
            functions={[()=>{},()=>functionA(file.name, ""+file.id, "file")]}
            levels={file.files}
          />
        ))
        :
          null
      }
    </>
  );
};

function  AddFolder() { 
  const [endpoint, setEndpoint] = useState(endpointsLevel.init);
  const [id, setId] = useState("");
  const [type, setType] = useState<"level"|"file">("level");
  const [enlace, setEnlace] = useState<Enlace>({
    endpoint: endpoint,
    id: id,
    type: type
  });
  const [newLevel, setNewLevel] = useState<string>("");

  const { data, error, mutate, isValidating } = useSWR([enlace.endpoint, enlace.id, enlace.type], fetcher);

  /**
   * issues: concatenacion de data */
  const issues:Response|null = data ? data : null; 
  /**
   * isEmpty: 
   * si data existe y [0] existe y si su tamaño es 0 return true
   */
  const isEmpty = data?.data?.length === 0;
  /**
   * isRefreshing: 
   * isValidating === true y data:existe y data.length === size
   */
  const isRefreshing = isValidating && (typeof data !== 'undefined');

  
  /**Funcion de Historial de Navegación*/
  const [enlaceHistory, setEnlaceHistory] = useState<EnlaceHistory[]>([{name: "Home", id:'', type:"level"}]);
  /**Funcion de Abrir Dialog*/ const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isOpenFile, setIsOpenFile] = useState<boolean>(false);

  React.useEffect(() => {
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
  const closeModal = () => {
    setIsOpen(false);
  }
  const closeModalFile = () => {
    setIsOpenFile(false);
  }
  const openModal = () => {
    setIsOpen(true);
  }
  const openModalFile = () => {
    setIsOpenFile(true);
  }

  const inputHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputLevel = event.target.value;
    setNewLevel(inputLevel);
  }

  return (
    <>
      <div className="container flex flex-col h-full p-4 space-y-4">
        <p className="w-full px-8 py-4 text-2xl font-semibold text-indigo-600 uppercase bg-white rounded-xl">
          niveles </p>
        <div className="flex flex-col flex-1 w-full px-8 py-4 bg-white rounded-xl space-y-4">
          <div className="flex flex-row items-center justify-between w-full">
            <div className="flex flex-row items-center w-auto space-x-1">
              {
                enlaceHistory.map((enlace, index) => {
                  return(
                    <div key={index} className="flex flex-row items-center space-x-1">
                      <p>
                        /
                      </p>
                      <p 
                        className="w-full py-2 border-b-2 border-gray-500"
                        onClick={()=>changeReturnLevel(index)}
                      >
                        {enlace.name}
                      </p>
                    </div>
                  );
                })
              }
            </div>
            <div className="flex flex-row items-center space-x-2">
              <button 
                className="px-4 py-2 text-white bg-indigo-500 rounded-lg"
                onClick={()=>{mutate()}}
              >
                Refresh
              </button>
              <button 
                className="px-4 py-2 text-white bg-indigo-500 rounded-lg"
                onClick={openModal}
              >
                Añadir Nivel
              </button>
              <button 
                className="px-5 py-2 text-white bg-indigo-500 rounded-lg"
                onClick={openModalFile}
              >
                Añadir File
              </button>
            </div>
          </div>
          <div className="flex flex-row flex-wrap items-start justify-start w-full h-auto p-8 border-2 rounded-lg ">
            <Levels response={issues} functionA={changeAddLevel} /> 
          </div>
        </div>
      </div>
      <Transition appear show={isOpenFile} as={Fragment}>
        <Dialog
          as="div"
          className="fixed inset-0 z-10 mx-auto overflow-y-auto"
          onClose={closeModalFile}
        >
          <div className="min-h-screen px-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <Dialog.Overlay className="fixed inset-0" />
            </Transition.Child>

            {/* This element is to trick the browser into centering the modal contents. */}
            <span
              className="inline-block h-screen align-middle"
              aria-hidden="true"
            >
              &#8203;
            </span>
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <div className="inline-block w-full max-w-2xl p-6 my-8 overflow-hidden text-left align-middle bg-white shadow-xl transition-all transform rounded-2xl">
                <Dialog.Title
                  as="h3"
                  className="text-lg font-medium text-gray-900 leading-6"
                >
                  Añadir File
                </Dialog.Title>
                <div className="mt-2">
                  <div className="flex items-center w-full ">
                    <div className="w-2/6">
                      <p className="w-full">Nombre</p>
                    </div>
                    <div className="w-4/6">
                      <input 
                        className="w-full px-4 py-2 placeholder-gray-400 border-2 border-gray-500 rounded-md" 
                        type="text" 
                        placeholder="" 
                        onChange={
                        (event)=>{
                          inputHandler(event)
                        }
                        }
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-row items-center justify-end mt-4 space-x-4">
                  <button
                    type="button"
                    className="inline-flex justify-center px-8 py-2 text-sm font-medium text-blue-900 bg-blue-100 border border-transparent rounded-md hover:bg-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500"
                    onClick={()=>{
                      postLevel(newLevel, enlaceHistory[enlaceHistory.length-1].id);
                      mutate();
                      closeModal();
                      mutate();
                    }}
                  >
                    Añadir
                  </button>
                  <button
                    type="button"
                    className="inline-flex justify-center px-8 py-2 text-sm font-medium text-red-900 bg-red-100 border border-transparent rounded-md hover:bg-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500"
                    onClick={closeModalFile}
                  >
                    Cerrar
                  </button>
                </div>
              </div>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>
      <Transition appear show={isOpen} as={Fragment}>
        <Dialog
          as="div"
          className="fixed inset-0 z-10 mx-auto overflow-y-auto"
          onClose={closeModal}
        >
          <div className="min-h-screen px-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <Dialog.Overlay className="fixed inset-0" />
            </Transition.Child>

            {/* This element is to trick the browser into centering the modal contents. */}
            <span
              className="inline-block h-screen align-middle"
              aria-hidden="true"
            >
              &#8203;
            </span>
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <div className="inline-block w-full max-w-2xl p-6 my-8 overflow-hidden text-left align-middle bg-white shadow-xl transition-all transform rounded-2xl">
                <Dialog.Title
                  as="h3"
                  className="text-lg font-medium text-gray-900 leading-6"
                >
                  Añadir Nivel
                </Dialog.Title>
                <div className="mt-2">
                  <div className="flex items-center w-full ">
                    <div className="w-2/6">
                      <p className="w-full">Nombre</p>
                    </div>
                    <div className="w-4/6">
                      <input 
                        className="w-full px-4 py-2 placeholder-gray-400 border-2 border-gray-500 rounded-md" 
                        type="text" 
                        placeholder="" 
                        onChange={
                        (event)=>{
                          inputHandler(event)
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-row items-center justify-end mt-4 space-x-4">
                  <button
                    type="button"
                    className="inline-flex justify-center px-8 py-2 text-sm font-medium text-blue-900 bg-blue-100 border border-transparent rounded-md hover:bg-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500"
                    onClick={()=>{
                      postLevel(newLevel, enlaceHistory[enlaceHistory.length-1].id);
                      mutate();
                      closeModal();
                      mutate();
                    }}
                  >
                    Añadir
                  </button>
                  <button
                    type="button"
                    className="inline-flex justify-center px-8 py-2 text-sm font-medium text-red-900 bg-red-100 border border-transparent rounded-md hover:bg-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500"
                    onClick={closeModal}
                  >
                    Cerrar
                  </button>
                </div>
              </div>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}

AddFolder.layout = adminLayout;

export default AddFolder;
