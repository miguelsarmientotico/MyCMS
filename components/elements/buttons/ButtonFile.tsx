import React, { useState, Fragment } from 'react';
import ButtonOptionIcon from '../../elements/buttons/ButtonOptionIcon';
import { EventClick } from 'components/elements/common/EventClick';
import Image from 'next/image';
import type { File } from 'types/fileManager'
import { Badge } from 'primereact/badge';
import { ArrowCircleRightIcon } from '@heroicons/react/outline';

interface ButtonFile {
  file: File
}
export const ButtonFile: React.FC<ButtonFile> = ({ file }) => {
  let srcImage = "";
  console.log("inicio de la validacion");
  switch (parseInt(file.documentType.toString())) {
    //0: carpeta iconos
    case 0:
      srcImage = "/folder/fYellow.svg";
      break;
    //1: carpeta contenedora
    case 1:
      srcImage = "/folder/fDarkBlue.svg";
      break;
    //2: documento
    case 2:
      srcImage = "/file/pdf.svg";
      break;
    //3: video
    case 3:
      srcImage = "/file/multimedia.svg";
      break;
    //4: modelo 3d
    case 4:
      srcImage = "/file/modelado-3d.svg";
      break;
    //5: imagen
    case 5:
      srcImage = "/file/imagen.svg";
      break;
    //default: carpeta contenedora
    default:
      srcImage = "/folder/fBlack.svg";
      break;
  }
  const open = (file: File) => {
    switch (parseInt(file.documentType.toString())) {
      //0: carpeta iconos
      case 0:
        file.functionsFile.OpenFile.function(file)
        break;
      //1: carpeta contenedora
      case 1:
        file.functionsFile.OpenFile.function(file)
        break;
      //2: documento
      case 2:
        file.functionsFile.OpenPDF.function(file.functionsFile.OpenPDF.args)
        break;
      //3: video
      case 3:
        file.functionsFile.OpenVideo.function(file.functionsFile.OpenVideo.args)
        break;
      //4: modelo 3d
      case 4:
        srcImage = "/file/modelado-3d.svg";
        break;
      //5: imagen
      case 5:
        file.functionsFile.OpenImage.function(file.functionsFile.OpenImage.args)
        break;
      //default: carpeta contenedora
      default:
        srcImage = "/folder/fYellow.svg";
        break;
    }

  }
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  return (
    <button
      onClick={(event) => EventClick(event, () => file.functionsFile.SelectFile(file), () => open(file), () => { })}
      onContextMenu={(event) => EventClick(event, () => file.functionsFile.SelectFile, () => file.functionsFile.OpenFile, () => { })}
      className="relative flex flex-col items-center justify-center w-48 h-48 mt-6 ml-6 bg-gray-100 rounded-xl ring-gray-200 ring-2 hover:ring-4 focus:ring-4 focus:ring-blue-400 focus:outline-none group dark:bg-opacity-5"
      ref={buttonRef}
    >
      {
        !(file.slug?.toString().length === 0) && !isNaN(parseInt('' + file.slug?.toString())) && <Badge
          className="absolute z-50 top-2 right-2 "
          value={file.slug?.toString()}
          style={{ backgroundColor: "black",  overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", maxWidth:"90%"}}
        />
      }
      <div className="w-full py-5 h-4/5">
        <div className="relative w-full h-full ">
          <Image src={srcImage} alt="Folder logo" layout="fill" objectFit="contain" />
        </div>
        <p className="text-xs font-medium text-center text-gray-600 truncate dark:text-white px-2 py-1">
          {(file.documentType === 0 || file.documentType === 1) && file.name}
          {(file.documentType === 2 || file.documentType === 5) && file.description}
          {(file.documentType === 3) && file.tag}
        </p>
      </div>
      <button
        className="absolute w-8 h-8 bg-white rounded-full bg-opacity-50 top-1/4 right-1 lg:hidden"
        onClick={() => open(file)}
      >
        <ArrowCircleRightIcon className="w-8 h-8 text-black" />
      </button>
      <div className="relative flex items-center justify-center w-11/12 rounded-xl h-1/5">


        <ButtonOptionIcon
          RefButton={buttonRef}
          file={file}
        />
      </div>
    </button>
  );
};

