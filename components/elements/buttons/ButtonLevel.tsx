import React from 'react';
import ButtonOptionIcon from '../../elements/buttons/ButtonOptionIcon';
import {EventClick} from 'components/elements/common/EventClick';
import Image from 'next/image';
import type { Level } from 'types/fileManager'
import { ContextMenu } from 'primereact/contextmenu';
import {ArrowCircleRightIcon} from '@heroicons/react/outline';
import {Badge} from 'primereact/badge';

interface ButtonLevel {
  level:Level
}
export const ButtonLevel:React.FC<ButtonLevel> = ({level}) => {
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  return (
    <>
    <button 
      onClick={(event) => EventClick(event, () => level.functionsLevel!.SelectLevel.function(level), () => level.functionsLevel!.OpenLevel.function(level), ()=>{event.preventDefault();console.log("lkfjal")})}
      className="relative flex flex-col items-center justify-center w-48 h-48 mt-6 ml-6 bg-gray-100 group rounded-xl ring-gray-200 ring-2 hover:ring-4 focus:ring-4 focus:ring-blue-400 focus:outline-none dark:bg-opacity-5"
      ref={buttonRef}
    >
      {
        !(level.slug?.toString().length===0) && !isNaN(parseInt(''+level.slug?.toString())) && <Badge 
          className="absolute z-50 top-2 right-2 " 
          value={level.slug?.toString()} 
          style={{backgroundColor:"black"}}
        />
      }
      {
        //<Badge 
        //className="absolute z-50 top-2 right-2 " 
        //value={level.slug?.toString()} 
        //style={{backgroundColor:"black"}}
        ///>
      }
      <div className="w-full py-5 h-4/5">
        <div className="relative w-full h-full ">
          <Image src="/folder/fDarkGray.svg" alt="Folder logo" layout="fill" objectFit="contain" />
        </div>
        <p className="text-xs font-medium text-center text-gray-600 truncate dark:text-white px-2 py-1">
          {level.name} 
        </p>
      </div>
      <button 
        className="absolute w-8 h-8 bg-white rounded-full bg-opacity-50 top-1/4 right-1 lg:hidden"
        onClick={() => level.functionsLevel!.OpenLevel.function(level)}
      >
        <ArrowCircleRightIcon className="w-8 h-8 text-black" />
      </button>
      <div className="relative flex items-center justify-center w-11/12 rounded-xl h-1/5">
        
        <ButtonOptionIcon 
          RefButton={buttonRef} 
          level={level}
        />
      </div>
    </button>
      </>
  );
};
