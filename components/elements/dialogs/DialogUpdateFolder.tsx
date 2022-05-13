import React, {useEffect} from 'react';
import Image from 'next/image';
import useSWR from 'swr';
import {Level} from 'types/fileManager'
import {File} from 'types/fileManager'
import {Dialog} from 'primereact/dialog';
import {GetToken} from 'api/RelengAPI/RelengAPI';
import {DialogLoading} from 'components/elements/dialogs/DialogLoading';
import {EnlaceHistory} from 'types/fileManager';
import { Dropdown } from 'primereact/dropdown';

async function postFolder(newValues:any, addFolderParams:AddFolder){ 
  console.log('newValues',newValues);
  const token = await GetToken();
  console.log("token", token);
  const settings = {
    method: 'PUT',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      ...newValues,
      slug: newValues.slug
    })
  };

    console.log('respuestaaaaaaa1',settings);
  try{
    const levelsData = await fetch(`${process.env.RELENG_API_HOST}updateFile/${addFolderParams.fileParams.id}`, settings);
    const respuesta= await levelsData.json();
    console.log(levelsData);
    console.log('respuestaaaaaaa',respuesta);
    return {
      props:{
        data: respuesta.data,
      },
    };
  }
  catch(error){
    console.log("error");
  }
}

interface AddFolder{
  levelParams: any;
  fileParams: any;
  estado: boolean;
  cambioEstado: any;
  history: any;
  updateHistory: any;
  actualizar: any
}
interface Icon{
  id: number
  name: string,
  url: string,
  tag: null|string,
}
interface ResponseIcon{
  status: string;
  message: string;
  data: Icon[]
}

const renderFooter = (newValues:any, addFolderParams: any, setDialogState: any, SetErrors: any) => {
  return (
    <div className="flex flex-row justify-end space-x-4">
      <button 
        onClick={async() => {
          if(!newValues.name) {
            SetErrors('errorNameFolder');
            return ;
          }
          setDialogState(true);
          await postFolder(newValues, addFolderParams);
          await addFolderParams.actualizar();
          setDialogState(false);
          addFolderParams.cambioEstado(false);
        }} 
        className="px-4 py-1 text-white rounded-lg bg-pantone-325"
      >
        Actualizar 
      </button>
      <button 
        onClick={()=>{
          addFolderParams.cambioEstado(false);
        }} 
        className="px-4 py-1 text-white rounded-lg bg-pantone-1725"
      >
        Cerrar
      </button>
    </div>
  );
}
const renderFooterIcon = (actualizarIcon:any, setDialogStateAllIcons:any) => {
  return (
    <div className="flex flex-row justify-end space-x-4">
      <button 
        onClick={() => {
          actualizarIcon();
          setDialogStateAllIcons(false);
        }} 
        className="px-4 py-1 text-white rounded-lg bg-pantone-325"
      >
        Actualizar
      </button>
      <button onClick={()=>{setDialogStateAllIcons(false)}} className="px-4 py-1 text-white rounded-lg bg-pantone-1725">
        Cerrar
      </button>
    </div>
  );
}

const DataIcons:React.FC<any> = (data:DataIcon) => {
  console.log('data', data);
  console.log('data1', data.data);
  console.log('data2', data.data?.data);
  if(!data.data) return <p>Loading...</p>
    return (
      <>
        {
          data.data?
          data.data.data.map((elem: Icon)=>(

            <button onClick={()=>{
              data.setIcon(elem.url);
            }}
              className="relative w-20 h-20 m-1"
            >
              <Image 
                loader={()=>elem.url}
                src={elem.url} 
                alt="imagen"
                layout="fill"
                objectFit="cover"
                quality={20}
                className="m-1 bg-black"
              />
            </button>
          ))
          :
            null
        }
      </>
    );
} 

export async function fetcher(url:string):Promise<ResponseIcon>{
  const token = await GetToken();
  const settings = {
    method: "GET",
    headers: {
      Authorization: "Bearer "+token,
    },
  };
  try{
    const levelsData = await fetch(url, settings);
    const respuesta= await levelsData.json();
    let icons:Icon[] = respuesta.data
    const response:ResponseIcon = {
      status: respuesta.status,
      message: respuesta.message,
      data: icons,
    }
    console.log("response",response);
    return response;
  }
  catch(error){
    return {
      status: "error",
      message: "error",
      data: [],
    }
  }
}
interface DataIcon{
  data: ResponseIcon | null
  setIcon: any
}

interface NewFolder{
  name: string;
  slug: string;
  documentType: any;
  icon_url: string;
  is_pdf: number;
  is_video: number;
  have_questions: number;
}
let empty:NewFolder = {
  name: '',
  slug: '',
  documentType: null,
  icon_url: '#',
  is_pdf: 1,
  is_video: 1,
  have_questions: 1,
};
 const cities = [
        { name: 'Folder Simple', code: 1 },
        { name: 'Folder Icono', code: 0 },
    ];

const DialogAddFolder = (addFolderParams: AddFolder) => {

  const initialErrors: any = {
    errorNameFolder: {
      message: "Ingrese el nuevo Folder",
      state: false
    },
  };
  const [errors, setErrors] = React.useState<any>(initialErrors);

  
  console.log('addFolderParams',addFolderParams);
  const [newValues, setNewValues] = React.useState<NewFolder>({
    ...empty,
  });
  const handleChangeDocumentType = (event:number, name:string) => {
    try{
      console.log(name);
      setNewValues({
        ...newValues,
        documentType: event
      })
    }
    catch (e){
      console.log("no se encontro el tipoo de dato");
    }
    console.log('newValues',newValues)
  }
  const handleChange = (event:any, name:string) => {
    console.log('valorrrr');
    let value = event.target.value;
    if(name==='slug' && value ===  ""){
      value='0';
    }

    try{
      console.log(name);
      setNewValues({
        ...newValues,
        [name]: value
      })
    }
    catch (e){
      console.log("no se encontro el tipoo de dato");
    }
    console.log('newValues',newValues)
  }
  const actualizarIcon = () => {
    setNewValues({
      ...newValues,
      icon_url: newIcon
    })
  }
  console.log(addFolderParams.history);
  const [dialogIcons, setDialogIcons] = React.useState<boolean>(false)

  const { data, error, mutate, isValidating } = useSWR(`${process.env.RELENG_API_HOST}icons`, fetcher);
  const isRefreshing = isValidating && (typeof data !== 'undefined');
  const issues:ResponseIcon|null = data ? data : null; 
  console.log("icon", newValues.icon_url);
  const [dialogState, setDialogState] =React.useState<boolean>(false); 

  const [dialogStateAllIcons, setDialogStateAllIcons] = React.useState<boolean>(false);

  const [newIcon, setNewIcon] = React.useState<string>('');
  const SetErrors = (name: string) => {
    setErrors({
      ...errors,
      [name]:{
        message: errors[name].message,
        state: true
      }
    });
  }

  React.useEffect(()=>{
    console.log('dolder',addFolderParams.fileParams.slug);
    console.log('new1',newValues);
    setErrors(initialErrors);
    setNewValues({
      ...empty,
      name: addFolderParams.fileParams.name,
      icon_url: addFolderParams.fileParams.icon_url,
      slug: addFolderParams.fileParams.slug,
      documentType: addFolderParams.fileParams.documentType
    });
    console.log('new2',newValues);
  },[addFolderParams.estado]);

  return (
    <>
      <DialogLoading
        dialogState={dialogState}
      />
      <Dialog 
        header="Actualizar Folder"
        draggable={false} 
        visible={addFolderParams.estado} 
        onHide={() => {
          addFolderParams.cambioEstado(false)
        }} 
        breakpoints={{'960px': '75vw'}} 
        style={{width: '40vw'}} 
        footer={renderFooter(newValues, addFolderParams, setDialogState, SetErrors)}
        baseZIndex={10}
      >
        <div className="flex flex-col w-full mb-6 space-y-8">
          <div className="flex flex-col w-full space-y-1">
            <div className="flex flex-row justify-between space-x-4">
              <p>
                Nombre del Folder:
              </p>
              <input 
                type="text" 
                placeholder="" 
                value={newValues!.name}
                onChange={(event)=>handleChange(event,'name')}
                className="px-2 border-2 rounded-lg" 
              />
            </div>
            {errors['errorNameFolder'].state &&<span className="text-xs text-right text-red-500">* {errors['errorNameFolder'].message}</span>}
          </div>
        </div>
        <div className="flex flex-col w-full space-y-8">
          <div className="flex flex-row items-center justify-between space-x-4">
            <Image 
              src={!newValues.icon_url?'/null.png':newValues.icon_url} 
              alt="imagen"
              width={100} 
              height={100}
              className="bg-black"
            />
            <button 
              className="h-10 px-5 py-1 text-white rounded-lg bg-pantone-cool-gray-10"
              onClick={()=>{
                setNewIcon(!newValues.icon_url?'/null.png':newValues.icon_url);
                setDialogStateAllIcons(true); 
              }}
            >
              Selecciona otro Icono
            </button>
          </div>

          <div className="flex flex-row justify-between space-x-4">
            <p>
              Orden:
            </p>
            <input 
              type="number" 
              min="0"
              value={newValues.slug}
              placeholder="0" 
              onChange={(event)=>handleChange(event,'slug')}
              className="px-2 border-2 rounded-lg" 
            />
          </div>
          {/*
          <div className="flex flex-row justify-between space-x-4">
            <p>
              Tipo de Documento:
            </p>
            <Dropdown 
              value={cities.find((value)=>value.code===newValues.documentType)} 
              options={cities} 
              onChange={(event)=>{
                handleChangeDocumentType(parseInt(event.target.value.code.toString()),'documentType');
              }} 
              optionLabel="name" placeholder="Select a City" 
            />
          </div>
            */}
        </div>
      </Dialog>
      <Dialog 
        header="Actualizar Icono" 
        visible={dialogStateAllIcons} 
        onHide={() => setDialogStateAllIcons(false)} 
        breakpoints={{'960px': '75vw'}} 
        style={{width: '50vw'}} 
        footer={renderFooterIcon(actualizarIcon, setDialogStateAllIcons)}
        baseZIndex={10}
      >
        <div className="flex flex-col w-full mb-4 overflow-y-auto border-2 border-black space-y-8 max-h-80">
          <div className="flex flex-row flex-wrap ">
            <DataIcons
              data={issues}
              setIcon={setNewIcon}           
            />
          </div>
        </div>
        <div className="flex w-full mb-4">
          <div className="flex flex-row justify-center w-full">
            <Image 
              src={newIcon} 
              alt="imagen"
              width={100} 
              height={100}
              quality={50}
              className="m-1 bg-black"
            />
          </div>
        </div>
      </Dialog>
    </>
  );
}
export default DialogAddFolder;
