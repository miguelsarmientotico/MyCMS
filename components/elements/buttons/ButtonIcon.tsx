import React, {useState, Fragment} from 'react';
import ButtonOptionIconIcon from '../../elements/buttons/ButtonOptionIconIcon';
import {EventClick} from 'components/elements/common/EventClick';
import Image from 'next/image';
import type { IconFunction } from 'types/fileManager'

export const ButtonIcon:React.FC<IconFunction> = (iconfunction: IconFunction) => {

  const buttonRef = React.useRef<HTMLButtonElement>(null);
  return (
    <button 
      onClick={(event) => EventClick(event,()=>iconfunction.functionsIcon.SelectIcon.function(iconfunction.icon),() => iconfunction.functionsIcon.OpenIcon.function(iconfunction.functionsIcon.OpenIcon.args),  ()=>{})}
      onContextMenu={(event) => EventClick(event,()=>{}, ()=>{}, ()=>{})}
      className="flex flex-col items-center justify-center w-48 h-48 mt-6 ml-6 bg-gray-100 rounded-xl ring-gray-200 ring-2 hover:ring-4 focus:ring-4 focus:ring-blue-400 focus:outline-none group dark:bg-opacity-5"
      ref={buttonRef}
    >
      <div className="w-full py-5 h-4/5">
        <div className="relative w-full h-full ">
          <Image 
            loader={()=>iconfunction.icon.url}
            src={iconfunction.icon.url} 
            alt="Folder logo" layout="fill" 
            objectFit="contain" 
          />
        </div>
      </div>
      <div className="relative flex items-center justify-center w-11/12 rounded-xl h-1/5">
        <p className="text-xs font-medium text-center text-gray-600 truncate">
          {""}
        </p>
        <ButtonOptionIconIcon 
          RefButton={buttonRef} 
          iconfunction={iconfunction}
        />
      </div>
    </button>
  );
};

