import React, {useState, useRef} from 'react';
import useSWR from 'swr';
import IconAdmin from '../../elements/headers/iconAdmin';
import HeaderAdmin from '../../elements/headers/headerAdmin';
import { DatasIcon } from '../../elements/views/ViewIcons';
import { useSession } from "next-auth/client"
import type {UserToken} from '../../../services/auth-header';
import {
  PlusCircleIcon,
  PlusIcon,
  ArrowCircleUpIcon,
} from '@heroicons/react/outline';
import { 
  ChevronDownIcon,
  ChevronRightIcon,
  CloudIcon,
  ViewGridIcon,
  ViewListIcon,
  HeartIcon,
} from '@heroicons/react/solid';
import type { Level } from 'types/fileManager'
import type { Icon } from 'types/fileManager'
import type { ImageLevel } from 'types/fileManager'
import type { ResponseLevelImage } from 'types/fileManager'
import type { EnlaceHistory } from 'types/fileManager'
import type { Enlace } from 'types/fileManager'
import {fetchericons} from 'api/RelengAPI/RelengAPI';
import { Menu } from 'primereact/menu';


declare module "primereact/dialog";
import DialogAddIcon from 'components/elements/dialogs/DialogAddIcon';
import DialogRemoveIcon from 'components/elements/dialogs/DialogRemoveIcon';
import DialogViewIcon from 'components/elements/dialogs/DialogViewIcon';

const endpointsLevel = {
  init: `${process.env.RELENG_API_HOST}levels`,
  others: `${process.env.RELENG_API_HOST}levelEspecific/`,
  post: `${process.env.RELENG_API_HOST}createLevel`,
  delete: `${process.env.RELENG_API_HOST}deleteLevel`
};

const endpointsFile = {
  init: `${process.env.RELENG_API_HOST}files`,
  others: `${process.env.RELENG_API_HOST}fileEspecific/`,
  post: `${process.env.RELENG_API_HOST}createFiles`
};

type DialogType = "AddIcon"|"ViewIcon"|"RemoveIcon"|"";

interface DialogParams{
  icon?: Icon|null;
  type: DialogType;
  estado: boolean;
  cambioEstado: any;
  history:any;
  cambioHistory:any;
  actualizar: any
}

const DialogOpen = (dialogParams:DialogParams) => {

  if(dialogParams.type === "AddIcon" && dialogParams.estado){
    return(
      <DialogAddIcon
        icon = {dialogParams.icon!}
        estado = {dialogParams.estado}
        cambioEstado = {dialogParams.cambioEstado}
        history = {dialogParams.history}
        updateHistory = {dialogParams.cambioHistory}
        actualizar = {dialogParams.actualizar}
      />
    )
  }
  if(dialogParams.type === "ViewIcon" && dialogParams.estado){
    return(
      <DialogViewIcon
        icon = {dialogParams.icon!}
        estado = {dialogParams.estado}
        cambioEstado = {dialogParams.cambioEstado}
        history = {dialogParams.history}
        updateHistory = {dialogParams.cambioHistory}
        actualizar = {dialogParams.actualizar}
      />
    )
  }
  if(dialogParams.type === "RemoveIcon"){
    return(
      <DialogRemoveIcon 
        icon = {dialogParams.icon!}
        estado = {dialogParams.estado}
        cambioEstado = {dialogParams.cambioEstado}
        history = {dialogParams.history}
        updateHistory = {dialogParams.cambioHistory}
        actualizar = {dialogParams.actualizar}
      />
    )
  }
  return (
    <>
    </>
  );
}


const ImageMenu = () => {

  const [token, setToken] = useState<UserToken|null>(null);
  const [session, loading] = useSession();
  const [endpoint, setEndpoint] = useState(endpointsLevel.init);
  const [id, setId] = useState("");
  const [type, setType] = useState<"level"|"file">("level");
  const [enlace, setEnlace] = useState<Enlace>({
    endpoint: endpoint,
    id: id,
    type: type
  });

  const { data, error, mutate, isValidating } = useSWR([`${process.env.RELENG_API_HOST}icons`], fetchericons);

  console.log('enlace',`${process.env.RELENG_API_HOST}icons`);
  console.log('daddadata',data);
  /**
   * issues: concatenacion de data */
  const issues:ResponseLevelImage|null = data ? data : null; 
  /**
   * isEmpty: 
   * si data existe y [0] existe y si su tamaño es 0 return true
   */
  const isEmpty = data?.levels?.length === 0;
  /**
   * isRefreshing: 
   * isValidating === true y data:existe y data.length === size
   */
  const isRefreshing = isValidating && (typeof data !== 'undefined');

  /**Funcion de Historial de Navegación*/
  const [enlaceHistory, setEnlaceHistory] = useState<EnlaceHistory[]>([{name: "Home", id:'', type:"level"}]);
  /**Funcion de Abrir Dialog*/ 
  const [isLevel, setIsLevel] = useState<boolean>(true);
  const [isFolder, setIsFolder] = useState<boolean>(false);
  const [isFile, setIsFile] = useState<boolean>(false);

  React.useEffect(() => {
    setToken(token);
  }, []);

  React.useEffect(() => {
    setIsFolder(enlaceHistory.length!==1);
    setIsFile(enlaceHistory[enlaceHistory.length-1].type==="file");
    mutate()
    console.log("hubo una actualizacion")
  }, [enlaceHistory]);

  const [levelCurrentSelected, setLevelCurrentSelected] = useState<Level|null>(null);
  const [iconCurrentSelected, setIconCurrentSelected] = useState<Icon|null>(null);
  /**
   * Selecciona los datos del Objeto seleccionado
   */

  const SelectCurrentIcon = (icon:Icon) => {
    console.log("se selecciono:", icon)
    setIconCurrentSelected(icon)
  }




  const [dialogState, setDialogState] = useState<boolean>(false);
  const [dialogType, setDialogType] = useState<DialogType>("");
  const openDialog = (dialogType:DialogType) => {
    setDialogState(true);
    setDialogType(dialogType)
  }
  const menu = useRef<any>(null);

  const items = [
    {
      label: 'Nuevo Icono',
      icon: 'pi pi-plus',
      command: () => {
        openDialog("AddIcon")
      }
    },
  ];

  return (
    <>
      <DialogOpen
        icon={iconCurrentSelected}
        type={dialogType}
        estado= {dialogState}
        cambioEstado={setDialogState}
        history={enlaceHistory}
        cambioHistory={setEnlaceHistory}
        actualizar={mutate}
      />
      {/**Tercera Columna
        * Opcion
        */}
      <div className="flex flex-col flex-grow min-h-full bg-white dark:bg-dark-option-general">
        {/**Herramienta General de la Opcion y Cabezera General*/}
        <div className="flex flex-row items-center flex-none w-full h-20 lg:h-24 bg-menu-light dark:bg-menu-dark lg:dark:bg-dark-option-general lg:bg-white">
          {/**Herramienta General*/}
          <IconAdmin/>
          {/**Cabezera General*/}
          <HeaderAdmin />
        </div>

        <div className="px-8 ">
          <div className="flex flex-row items-center justify-between flex-none w-full h-28">
            <div className="flex flex-col w-full space-y-5">
              <div className="flex flex-row justify-between w-full ">
                <p className="text-xl font-extrabold font-nunito dark:text-white">
                  Iconos
                </p>
                <div className="flex flex-row items-center flex-none invisible h-8 px-2 lg:visible space-x-6">
                  {
                    //isLevel && <button onClick={openAddLevel} className="flex items-center justify-center h-8 bg-opacity-30 space-x-1">
                    <button onClick={()=>openDialog("AddIcon")} className="flex items-center justify-center px-3 bg-gray-700 rounded-lg h-9 space-x-1">
                      <PlusIcon className="w-4 h-4 text-white" />
                      <p className="text-sm font-medium text-white">
                        Nuevo Icono
                      </p>
                    </button>
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
        {/**Estado de la Aplicacion*/}
        <div 
          className="z-10 flex-grow w-full overflow-y-auto bg-white card pb-7 dark:bg-dark-option-general" 
        >
          {/**Aplicacion Vacia*/}
          <div 
            className="flex items-center justify-center hidden w-full h-full "
          >
            <div 
              className="z-20 flex flex-col items-center justify-center w-56 h-56 text-gray-200 space-y-4 rounded-xl"
            >
              <CloudIcon className="w-28 h-28" />
              <p className="text-lg">Empty Cloud Drive</p>
            </div>
          </div>
          {/**thumbnail view*/}
          <div 
            className="flex flex-row justify-between w-full min-w-full px-6"
          >
            <div className="absolute z-50 bottom-8 right-8 lg:hidden">
              <Menu 
                model={items.filter((value:any)=>value!==false)} 
                popup 
                ref={menu} 
                id="popup_menu" 
                style={{width:'180px'}}
              />

              <button 
                className="flex items-center justify-center w-12 h-12 rounded-full bg-pantone-325 dark:bg-button-option"
                onClick={(event) => menu.current.toggle(event)}
              >
                <PlusIcon className="text-white dark:text-black w-7 h-7" />
              </button>
            </div>

            <div 
              className="flex flex-row flex-wrap w-full pb-8 overflow-y-auto border-t-2"
            >
              <DatasIcon 
                response={issues} 
                functionsIcon={{
                  SelectIcon: {
                    function: (SelectCurrentIcon),
                    name: "seleccionar",
                    args: null
                  },
                  OpenIcon: {
                    function: (openDialog),
                    name: "seleccionar",
                    args: "ViewIcon",
                  },
                  DeleteIcon: {
                    function: (openDialog),
                    name: "Eliminar",
                    args: "RemoveIcon"
                  }
                }}
              /> 

            </div>

          </div>
          {/**list view*/}
          <div className="flex flex-col hidden w-full">
            {/**header*/}
            <div className="w-full h-8 px-4 pt-3 bg-gray-400">
              <div>
              </div>
              <table className="items-start h-auto max-w-full min-w-full pr-2 text-xs bg-transparent border-collapse font-nunito">
                <thead>
                  <tr>
                    <th className="h-5 p-0 mx-0 bg-blue-200 border-b-2 w-3.5">
                    </th>
                    <th className="w-12 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                      <div className="flex flex-row items-start justify-start h-full pt-0 pl-1 bg-gray-500 space-x-0">
                        <div className="w-2 h-4 bg-blue-700">
                        </div>
                        <div className="w-3.5 bg-red-700 mt-0">
                          <HeartIcon />
                        </div>
                      </div>
                    </th>
                    <th className="p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                      <div className="flex flex-row items-start justify-start h-full pt-0 pl-1 bg-gray-500 ">
                        <div className="flex-grow h-4 bg-blue-700">
                          Name
                        </div>
                        <div className="w-3.5 h-4 bg-red-700">
                        </div>
                      </div>
                    </th>
                    <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                      <div className="flex flex-row items-start justify-start h-full pt-0 pl-1 bg-red-500 ">
                        <div className="flex justify-between flex-grow h-4 bg-blue-700">
                          <p className="flex-grow">
                            Size
                          </p>
                          <ChevronDownIcon className="w-3" />
                        </div>
                        <div className="w-3.5 h-4 bg-red-700">
                        </div>
                      </div>
                    </th>
                    <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                      <div className="flex flex-row items-start justify-start h-full pt-0 pl-1 bg-indigo-500 ">
                        <div className="flex-grow h-4 bg-blue-700">
                          Type
                        </div>
                        <div className="w-3.5 h-4 bg-red-700">
                        </div>
                      </div>
                    </th>
                    <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                      <div className="flex flex-row items-start justify-start h-full pt-0 pl-1 bg-pink-500 ">
                        <div className="flex-grow h-4 bg-blue-700">
                          date added
                        </div>
                        <div className="w-3.5 h-4 bg-red-700">
                        </div>
                      </div>
                    </th>
                    <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2"> <div className="flex flex-row items-start justify-start w-full h-full pt-0 pl-1 bg-gray-500 ">
                      <div className="flex-grow h-4 bg-blue-700">
                        Opciones
                      </div>
                    </div>
                    </th>
                    <th className="w-5 h-5 p-0 ml-0 mr-2 bg-blue-200 border-b-2">
                    </th>
                    <th className="w-6 h-5 p-0 ml-0 mr-2 bg-gray-200 border-b-2">
                    </th>
                  </tr>
                </thead>
              </table>
            </div>
            {/**body list*/}
            <div className="px-4">
              <table className="items-start h-auto max-w-full min-w-full pr-2 text-xs bg-transparent border-collapse font-nunito">
                <tbody>
                  <tr>
                    <th className="h-9 p-0 mx-0 bg-blue-700 border-b-2 w-3.5">
                    </th>
                    <th className="w-12 h-8 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                      <div className="flex flex-row items-center justify-start h-full pt-0 pl-1 bg-gray-500 space-x-0">
                        <div className="w-2 h-4 bg-blue-700">
                        </div>
                        <div className="w-3.5 bg-red-700 mt-0">
                          <HeartIcon />
                        </div>
                      </div>
                    </th>
                    <th className="p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                      <div className="flex flex-row items-center justify-start h-full px-1 bg-gray-500 ">
                        <div className="flex items-center flex-grow h-4 text-sm bg-blue-700">
                          <ChevronDownIcon className="w-3" />
                          <p className="flex-grow pl-5">
                            Name
                          </p>
                        </div>
                      </div>
                    </th>
                    <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                      <div className="flex flex-row items-center justify-start h-full px-1 bg-red-500 ">
                        <div className="flex justify-between flex-grow h-4 bg-blue-700">
                          Size
                        </div>
                      </div>
                    </th>
                    <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                      <div className="flex flex-row items-center justify-start h-full px-1 bg-indigo-500 ">
                        <div className="flex-grow h-4 bg-blue-700">
                          Type
                        </div>
                      </div>
                    </th>
                    <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                      <div className="flex flex-row items-center justify-start h-full px-1 bg-pink-500 ">
                        <div className="flex-grow h-4 bg-blue-700">
                          date added
                        </div>
                      </div>
                    </th>
                    <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9"> 
                      <div className="flex flex-row items-center justify-start w-full h-full px-1 bg-gray-500 ">
                        <div className="flex-grow h-4 bg-blue-700">
                          Opciones
                        </div>
                      </div>
                    </th>
                    <th className="w-5 p-0 ml-0 mr-2 bg-blue-200 border-b-2 h-9">
                    </th>
                    <th className="w-6 p-0 ml-0 mr-2 bg-gray-200 border-b-2 h-9">
                    </th>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ImageMenu;
