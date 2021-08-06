import React, {useState, Fragment} from 'react';
import {GetServerSideProps, GetStaticProps, GetStaticPropsContext} from 'next';
import Image from 'next/image';
import {Dialog} from '@headlessui/react';
import { Listbox, Transition } from '@headlessui/react'
import { CheckIcon, SelectorIcon, BriefcaseIcon, DotsHorizontalIcon} from '@heroicons/react/solid'
import { PuzzleIcon } from '@heroicons/react/outline'
// layout for page
import adminLayout from '../../layouts/adminLayout';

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
};
interface Image{
  base64: string;
  format: string;
  url: string;
  name: string;
  level_id: string;
  status: string;
};
interface LevelProps{
  name: string
};

let timer:NodeJS.Timeout;
function EventClick(event: React.MouseEvent<HTMLButtonElement>, ClickRight:()=>void):void ;
function EventClick(event: React.MouseEvent<HTMLButtonElement>, ClickRight:()=>void, DoubleClickRight?:()=>void):void ;
function EventClick(event: React.MouseEvent<HTMLButtonElement>, ClickRight:()=>void, DoubleClickRight?:()=>void, ClickLeft?:()=>void):void ;
function EventClick(event: React.MouseEvent<HTMLButtonElement>, ClickRight:()=>void, DoubleClickRight?:()=>void, ClickLeft?:()=>void):void {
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

//export const getStaticProps:GetStaticProps = async():Promise<{props:{data: Nivel[]}}> => {
  //const settings = {
    //method: 'GET',
    //headers: {
      //'Accept': 'application/json',
      //'Content-Type': 'application/json',
    //},
  //};
  //try{
    //const levelsData = await fetch('https://relengapiv1.relengcorp.com/api/levels', settings);
    //const respuesta= await levelsData.json();
    //return {
      //props:{
        //data: respuesta.data,
      //},
    //};
  //}
  //catch(error){
    //return {
      //props:{
        //data: [],
      //},
    //};
  //}
//}

//async function postLevel(name:string, parentId:number|null):Promise<{
  //props:{data: Nivel[]}
//}|null>{
  //const settings = {
    //method: 'POST',
    //headers: {
      //'Accept': 'application/json',
      //'Content-Type': 'application/json',
    //},
    //body: JSON.stringify({name:name, parent_id:parentId})
  //};
  //try{
    //console.log(parentId);
    //const levelsData = await fetch('https://relengapiv1.relengcorp.com/api/createLevel', settings);
    //const respuesta= await levelsData.json();
    //return {
      //props:{
        //data: respuesta.data,
      //},
    //};
  //}
  //catch(error){
    //return {
      //props:{
        //data: [],
      //},
    //};
  //}
//}
//
//export const getServerSideProps: GetServerSideProps<{
export const getStaticProps: GetStaticProps<{
  data: Nivel[]
}> = async()=> {
  const settings = {
    method: 'GET',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
  };
  try{
    const levelsData = await fetch('https://relengapiv1.relengcorp.com/api/levels', settings);
    const respuesta= await levelsData.json();
    return {
      props:{
        data: respuesta.data,
      },
    };
  }
  catch(error){
    return {
      props:{
        data: [],
      },
    };
  }
};

const foo = () => {
  console.log("un click");
}

const foo2 = () => {
  console.log("dos click");
}
const fooi = () => {
  console.log("un click der");
}

interface Props{
  data: Nivel[],
};

const ButtonLevel:React.FC<Nivel> = ({name, parent_id, functions, levels}: Nivel) => {
  return (
    <button 
      onClick={(event) => EventClick(event, ...functions)}
      onContextMenu={(event) => EventClick(event, ...functions)} 
      className="flex flex-col items-center justify-center w-48 h-48 mb-4 mr-4 bg-gray-100 rounded-lg ring-gray-200 ring-2 hover:ring-4 focus:ring-4 focus:ring-blue-400 focus:outline-none group"
    >
      <div className="py-8 h-4/5">
        <BriefcaseIcon className="h-full mx-auto text-yellow-500 " />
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

interface EnlaceHistory{
  name: string;
  parent_id: number|null;
  enlaces: Nivel[];
};

function  AddNivel(props:Props) {
  const levelLocal:Nivel[]= props.data;
  const [levelTemp, setLevelTemp] = useState<Nivel[]>(levelLocal);
  const [idParent, setIdParent] = useState<number|null>(null);
  const [enlaceHistory, setEnlaceHistory] = useState<EnlaceHistory[]>([{name: "Home", parent_id:null, enlaces: levelLocal}]);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [newLevel, setNewLevel] = useState<string>("");

  React.useEffect(() => {
    setLevelTemp(enlaceHistory[enlaceHistory.length-1].enlaces);
    setIdParent(enlaceHistory[enlaceHistory.length-1].parent_id);
  }, [enlaceHistory]);

  const changeReturnLevel = (index:number) => {
    setEnlaceHistory(enlaceHistory.slice(0,index+1));
  }
  const changeLevel= (name: string,parent_id: number|null, levels:Nivel[]) => {
    setEnlaceHistory([...enlaceHistory, {name:name,parent_id:parent_id, enlaces: levels}]);
  }

  const closeModal = () => {
    setIsOpen(false);
  }
  const openModal = () => {
    setIsOpen(true);
  }
  const inputHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputLevel = event.target.value;
    setNewLevel(inputLevel);
  }

  return (
    <>
      <div className="container flex flex-col h-full p-4 space-y-4">
        <p className="w-full px-8 py-4 text-2xl font-semibold text-indigo-600 uppercase bg-white rounded-xl">
          niveles
        </p>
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
            <div className="flex flex-row items-center">
              <button 
                className="px-4 py-2 text-white bg-indigo-500 rounded-lg"
                onClick={openModal}
              >
                Añadir nuevo
              </button>
            </div>
          </div>
          <div className="flex flex-row flex-wrap items-start justify-start w-full h-auto p-8 border-2 rounded-lg ">
            {
              levelTemp?
              levelTemp.map((nivel, index) => 
              <ButtonLevel 
                key={index} 
                id={nivel.id}
                name={nivel.name} 
                parent_id={nivel.parent_id} 
                functions={[()=>{},()=>changeLevel(nivel.name, nivel.id, nivel.levels)]}
                levels={nivel.levels}
              />
                           )
                           :
                             console.log("error")
            }
            <button >
            </button>
          </div>
        </div>
      </div>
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
                        onChange={(event)=>inputHandler(event)}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-row items-center justify-end mt-4 space-x-4">
                  <button
                    type="button"
                    className="inline-flex justify-center px-8 py-2 text-sm font-medium text-blue-900 bg-blue-100 border border-transparent rounded-md hover:bg-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500"
                    onClick={()=>{/*postLevel(newLevel, idParent)*/}}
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

AddNivel.layout = adminLayout;

export default AddNivel;
