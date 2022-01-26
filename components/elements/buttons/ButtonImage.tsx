import React, {useState, Fragment} from 'react';
import ButtonOptionIconImage from '../../elements/buttons/ButtonOptionIconImage';
import {EventClick} from 'components/elements/common/EventClick';
import Image from 'next/image';
import type { ImageLevel } from 'types/fileManager'
import {ArrowCircleRightIcon} from '@heroicons/react/outline';

export const ButtonImage:React.FC<ImageLevel> = (imageLevel: ImageLevel) => {

  const buttonRef = React.useRef<HTMLButtonElement>(null);
  return (
    <button 
      onClick={(event) => EventClick(event,()=>imageLevel.functionsImage.SelectImage(imageLevel),() => imageLevel.functionsImage.OpenImage.function(imageLevel.functionsImage.OpenImage.args),  ()=>{})}
      onContextMenu={(event) => EventClick(event,()=>{}, ()=>{}, ()=>{})}
      className="flex flex-col items-center justify-center w-48 h-48 mt-6 ml-6 bg-gray-100 rounded-xl ring-gray-200 ring-2 hover:ring-4 focus:ring-4 focus:ring-blue-400 focus:outline-none group dark:bg-opacity-5"
      ref={buttonRef}
    >
      <div className="w-full py-5 h-4/5">
        <div className="relative w-full h-full ">
          <Image src={imageLevel.url} alt="Folder logo" layout="fill" objectFit="contain" />
        </div>
      </div>
      <button 
        className="absolute w-8 h-8 bg-white rounded-full lg:hidden bg-opacity-50 top-1/4 right-1"
        onClick={() => imageLevel.functionsImage.OpenImage.function(imageLevel.functionsImage.OpenImage.args)}
      >
        <ArrowCircleRightIcon className="w-8 h-8 text-black" />
      </button>
      <div className="relative flex items-center justify-center w-11/12 rounded-xl h-1/5">
        <p className="text-xs font-medium text-center text-gray-600 truncate">
          {""}
        </p>
        <ButtonOptionIconImage 
          RefButton={buttonRef} 
          imageLevel={imageLevel}
        />
      </div>
    </button>
  );
};

