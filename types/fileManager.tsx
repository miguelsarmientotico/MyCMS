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


export interface FunctionsLevel {
  SelectLevel: {
    function: ((level: Level) => void),
    name: string,
    args: null | string
  };
  OpenLevel: {
    function: ((level: Level) => void),
    name: string,
    args: null | string
  };
  AddLevel: {
    function: ((level: Level) => void),
    name: string,
    args: null | string
  };
  AddFolder: {
    function: ((level: Level) => void),
    name: string,
    args: null | string
  };
  UpdateLevel: {
    function: any,
    name: string,
    args: null | string
  };
  DeleteLevel: {
    function: any,
    name: string
    args: null | string
  };
}

export interface FunctionsFile {
  SelectFile: ((file: File) => void);
  OpenFile: {
    function: ((file: File) => void),
    name: string,
    args: null | string
  }
  OpenPDF: {
    function: any,
    name: string,
    args: null | string
  }
  OpenVideo: {
    function: any,
    name: string,
    args: null | string
  }
  OpenImage: {
    function: any,
    name: string,
    args: null | string
  }
  AddFile: (() => void);
  UpdateFile: {
    function: any,
    name: string,
    args: null | string
  };
  UpdateCommonFile: {
    function: any,
    name: string,
    args: null | string
  };
  UpdateFolder: {
    function: any,
    name: string,
    args: null | string
  }
  DeleteFile: {
    function: any,
    name: string,
    args: null | string
  }
  ;
  DownloadFile: (() => void);
  ViewInfoFile: (() => void);
}

export interface FunctionsImage {
  SelectImage: ((image: ImageLevel) => void);
  OpenImage: {
    function: any,
    name: string,
    args: null | string
  }
  UpdateImage: (() => void);
  DeleteImage: {
    function: any,
    name: string,
    args: null | string
  };
  DownloadImage: (() => void);
  ViewInfoImage: (() => void);
}

export interface Level {
  id: number | null;
  parent_id: number | null;
  name: string;
  description: string | null;
  imgUrl: string | null;
  images: ImageLevel[] | null;
  slug: string | null;
  status: boolean;
  levels: Level[];
  files: File[];
  functionsLevel: FunctionsLevel | null
}

export interface File {
  id: number;
  parent_id: null;
  level_id: number;
  name: string;
  description: null;
  code_primary: string | null;
  code_secondary: string | null;
  tag: string | null;
  slug: string | null;
  icon_url: string;
  cover_url: null;
  documentType: number;
  file_url: null;
  status: boolean;
  files: [];
  functionsFile: FunctionsFile;
  historicals?: [];
};

export interface SelectLevelTemp {
  id: string;
  name: string;
  parent_id: string;
  slug: string
}

export interface SelectFileTemp {
  id: string;
  name: string;
  parent_id: string;
  slug: string
}

export interface ImageLevel {
  id: string;
  format: string;
  url: string;
  name: string;
  level_id: string;
  status: boolean;
  functionsImage: FunctionsImage
}

export interface Data {
  response: Response | null;
  functionsLevel: FunctionsLevel;
  functionsFile: FunctionsFile;
  params?: {
    history?: any,
    changeHistory?: any,
  }
}

export interface DataImage {
  response: ResponseLevelImage | null;
  functionsLevel: FunctionsLevel;
  functionsImage: FunctionsImage;
  params?: {
    history?: any,
    changeHistory?: any,
  }
}

export interface Response {
  status: string;
  message: string;
  files: File[];
  levels: Level[];
}

export interface ResponseLevelImage {
  status: string;
  message: string;
  images: ImageLevel[];
  levels: Level[];
}

export interface EnlaceHistory {
  name: string;
  id: string;
  type: "level" | "file"
};

export interface Enlace {
  endpoint: string;
  id: string;
  type: "level" | "file";
};

export interface Category {
  id: number | null;
  name: string;
  code: string;
  created_at: string;
  updated_at: string;
}
export interface CategoryCreate {
  name: string;
  code: string;
}

export interface Icon {
  id: number;
  name: string;
  tag: string | null;
  url: string;
  created_at?: string;
  updated_at?: string
}

export interface DataIcon {
  response: any,
  functionsIcon: any
}

export interface IconFunction {
  icon: Icon;
  functionsIcon: any;
}

export interface OptionsButton {
  label: string,
  icon?: string,
  command?: any,
  class?: string
}