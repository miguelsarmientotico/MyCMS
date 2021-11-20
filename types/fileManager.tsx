//import type { FunctionsLevel } from 'types/fileManager'
//import type { FunctionsFile } from 'types/fileManager'
//import type { Level } from 'types/fileManager'
//import type { ImageLevel } from 'types/fileManager'
//import type { File } from 'types/fileManager'
//import type { SelectLevelTemp } from 'types/fileManager'
//import type { SelectFileTemp } from 'types/fileManager'
//import type { Data } from 'types/fileManager'
//import type { Response } from 'types/fileManager'
//import type { EnlaceHistory } from 'types/fileManager'
//import type { Enlace } from 'types/fileManager'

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

export interface FunctionsLevel{
  SelectLevel: ((level:Level)=>void);
  OpenLevel: ((level:Level)=>void);
  AddLevel: (()=>void);
  AddFolder: (()=>void);
  UpdateLevel: (()=>void);
  DeleteLevel: (()=>void);
}

export interface FunctionsFile{
  SelectFile: ((file:File)=>void);
  OpenFile:((frle:File)=>void);
  OpenPDF: ((name:string, id:number|null, type:"level"|"file")=>void);
  OpenVideo: ((name:string, id:number|null, type:"level"|"file")=>void);
  AddFile: (()=>void);
  UpdateFile: (()=>void);
  DeleteFile: (()=>void);
  DownloadFile: (()=>void);
  ViewInfoFile: (()=>void);
}

export interface Level{
  id: number|null;
  parent_id : number | null;
  name: string;
  description: string|null;
  imgUrl: string|null;
  images: ImageLevel[]|null;
  slug: string|null;
  status: boolean;
  levels: Level[];
  files: File[];
  functionsLevel: FunctionsLevel|null
}

export interface ImageLevel{
  format: string;
  url: string;
  name: string;
  level_id: string;
  status: string;
}

export interface File{
  id: number;
  parent_id: null;
  level_id: number;
  name: string;
  description: null;
  tag: null;
  icon_url: string;
  cover_url: null;
  documentType: number;
  file_url: null;
  status: boolean;
  files: [];
  functionsFile: FunctionsFile
};

export interface SelectLevelTemp{
  id: string;
  name: string;
  parent_id: string;
  slug: string
}

export interface SelectFileTemp{
  id: string;
  name: string;
  parent_id: string;
  slug: string
}

export interface Data{
  response: Response|null;
  functionsLevel: FunctionsLevel;
  functionsFile: FunctionsFile;
  params?: {
    history: any,
    changeHistory: any
  }
}

export interface Response{
  status: string;
  message: string;
  files: File[];
  levels: Level[];
}

export interface EnlaceHistory{
  name: string;
  id: string;
  type: "level"|"file"
};

export interface Enlace{
  endpoint: string;
  id: string;
  type: "level"|"file";
};
