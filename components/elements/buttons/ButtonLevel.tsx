import React from 'react';
import ButtonOptionIcon from '../../elements/buttons/ButtonOptionIcon';
import {EventClick} from 'components/elements/common/EventClick';
import Image from 'next/image';
import type { Level } from 'types/fileManager'



export const ButtonLevel:React.FC<Level> = (levelParams: Level) => {
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  return (
    <button 
      onClick={(event) => EventClick(event, () => levelParams.functionsLevel!.SelectLevel(levelParams), () => levelParams.functionsLevel!.OpenLevel(levelParams), ()=>{})}
      onContextMenu={(event) => EventClick(event, () => levelParams.functionsLevel!.SelectLevel(levelParams), () => levelParams.functionsLevel!.OpenLevel, ()=>{})}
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
          {levelParams.name} 
        </p>
        <ButtonOptionIcon 
          RefButton={buttonRef} 
          functionsLevelOptions={levelParams}
        />
      </div>
    </button>
  );
};
