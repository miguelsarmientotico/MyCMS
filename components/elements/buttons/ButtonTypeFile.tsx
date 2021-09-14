import React from 'react';
import {EventClick} from  './../common/EventClick';
import Image from 'next/image';
import {DotsHorizontalIcon} from '@heroicons/react/solid'

interface Level{
  id: number|null;
  name: string;
  parent_id : number | null;
  levels: Level[];
  files: File[];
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
  levels?: Level[];
  files: [];
};

interface PropsButton<T>{
  propsInfo: T;
  propsOptions: T;
  functions: [
    ClickRight:()=>void, 
    DoubleClickRight?:()=>void, 
    ClickLeft?:()=>void
  ];
};

const ButtonGeneric = <T extends {}>(props: React.PropsWithChildren<PropsButton<T>>) => {
  return (
    <>
      <button 
        className="flex flex-col items-center justify-center w-48 h-48 mb-4 mr-4 bg-gray-100 rounded-lg ring-gray-200 ring-2 hover:ring-4 focus:ring-4 focus:ring-blue-400 focus:outline-none group"
        onClick={(event)=>EventClick(event,...props.functions)}
        onContextMenu={(event)=>EventClick(event,...props.functions)}
      >
      <div className="w-full py-5 h-4/5">
        <div className="relative w-full h-full ">
          {
            props.children
            //imagen
          }
        </div>
      </div>
      <div className="relative flex items-center justify-center w-full h-1/5">
        <p className="text-lg font-medium text-center text-gray-600 ">
          {
            props.children
          }
        </p>
        <DotsHorizontalIcon className="absolute invisible w-6 text-gray-500 group-hover:visible right-4" />
      </div>
      </button>
    </>
  );
}

export {ButtonGeneric};
