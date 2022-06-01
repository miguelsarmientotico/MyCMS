import React, { useRef } from 'react'
import Image from 'next/image';
import { Menu } from 'primereact/menu';
import { useRouter } from 'next/router';
import { TIPO_DOCUMENTO_CARPETA_CONTENEDORA, TIPO_DOCUMENTO_VIDEO, TIPO_INTERACTIVO, TIPO_PFD, TIPO_PIDS, TIPO_PLANTA_VIRTUAL } from 'types/FolderTypes';
import { UrlObject } from 'url';
import { EnumInteractivoType } from 'types/interactivo/InteractivoProcedure';

interface PropsCustomFolder {
  file: any;
  items: any[];
  url?: UrlObject | null;
  imgSrc: string
}
const CustomFolder = ({ file, items, url = null, imgSrc }: PropsCustomFolder) => {
  const menu = useRef<any>(null);
  const router = useRouter();

  const redirect = () => {
    if (url) {
      router.push(url);
    }
  }

  const itemsMenu = () => {
    if (url) {
      let opciones = items[0];
      let item = {
        label: 'Abrir',
        icon: 'pi pi-folder-open',
        command: () => {
          router.push(url);
        }
      };
      opciones.items.unshift(item);
    }

    return items;
  }

  const Container = ({ children }: any) => {
    if (url) {
      return <button className="relative w-48 h-48  border-gray-100 bg-gray-100 rounded-lg mx-2 my-2 dark:border-white dark:bg-gray-400 cursor-pointer ring-gray-200 hover:ring-2 ring-2 hover:ring-4 focus:ring-4 focus:ring-blue-400 focus:outline-none dark:bg-opacity-5">
        {children}
      </button>
    } else {
      return <div className='relative w-48 h-48  border-gray-100 bg-gray-100 rounded-lg mx-2 my-2 dark:border-white dark:bg-gray-400 ring-gray-200  ring-2 dark:bg-opacity-5'>
        {children}
      </div>
    }
  }

  return (
    <Container>
      <div>
        <div className='relative w-48 h-48' onDoubleClick={redirect}>
          <div className='relative w-24 h-24 mx-auto mt-3'>
            <Image src={imgSrc} layout='fill' draggable={false}/>
          </div>
          <div className='text-center w-48 px-2 py-1 dark:text-white text-sm'>{file.name}</div>
        </div>

        <Menu model={itemsMenu()} popup ref={menu} id={`pop${file.id}`} />
        <div className='absolute bottom-0 right-0 hover:bg-gray-400 rounded-full dark:bg-gray-400' aria-controls={`pop${file.id}`} aria-haspopup
          onClick={(event) => { if (menu != null) menu.current.toggle(event) }}>
          <i className='pi pi-ellipsis-v text-gray-900' />
        </div>
      </div>
    </Container>
  )

}


const FolderItems = ({ file, items }: any) => {

  switch (file.documentType) {
    case TIPO_DOCUMENTO_CARPETA_CONTENEDORA:
      if (file.is_pdf == 1 && file.is_video == 0)
        return (<CustomFolder file={file} items={items} imgSrc="/folder/fLigthGray.svg" />)

      else if (file.is_pdf == 0 && file.is_video == 1)
        return (<CustomFolder file={file} items={items} imgSrc="/folder/fDarkGray.svg" />)
      else
        return (<CustomFolder file={file} items={items} imgSrc="/folder/fLigthGray.svg" />)


    case TIPO_INTERACTIVO:
      const url_interactivo = { pathname: '/admin/interactivos/equipos', query: { id: file.id } };
      return (
        <CustomFolder
          file={file}
          items={items}
          imgSrc="/folder/fLigthBlue.svg"
          url={url_interactivo} />)

    case TIPO_PIDS:
      const url_pids = { pathname: '/admin/interactivos/procedures', query: { file: file.id, type:EnumInteractivoType.PIDS } };
      return (
        <CustomFolder
          file={file}
          items={items}
          imgSrc="/folder/fPurple.svg"
          url={url_pids} />)

    case TIPO_PFD:
      const url_pfd = { pathname: '/admin/interactivos/procedures', query: { file: file.id, type:EnumInteractivoType.PFD } }
      return (
        <CustomFolder
          file={file}
          items={items}
          imgSrc="/folder/fRed.svg"
          url={url_pfd} />)

    case TIPO_PLANTA_VIRTUAL:
      const url_planta = { pathname: '/admin/interactivos/plantasvirtuales', query: { file: file.id } };
      return (
        <CustomFolder
          file={file}
          items={items}
          imgSrc="/folder/fDarkGreen.svg"
          url={url_planta} />)
    default:
      return null;
  }
}

export default FolderItems