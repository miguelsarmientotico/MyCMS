import React, { useRef } from 'react'
import Image from 'next/image';
import { Menu } from 'primereact/menu';
import { useRouter } from 'next/router';
import { TIPO_DOCUMENTO_CARPETA_CONTENEDORA, TIPO_DOCUMENTO_VIDEO, TIPO_INTERACTIVO, TIPO_PFD, TIPO_PIDS, TIPO_PLANTA_VIRTUAL } from 'types/FolderTypes';

const FolderItems = ({ file, items }: any) => {
  const menu = useRef<any>(null);
  const router = useRouter();

  switch (file.documentType) {
    case TIPO_DOCUMENTO_CARPETA_CONTENEDORA:
      if (file.is_pdf == 1 && file.is_video == 0)
        return (
          <div className='relative w-48 h-48 border border-gray-300 bg-gray-100 rounded-lg mx-2 my-2 dark:border-white dark:bg-gray-800'
            onDoubleClick={() => {
              //router.push({ pathname: '#', query: { id: file.id } })
            }}>
            <div className='relative w-24 h-24 mx-auto'>
              <Image src={"/folder/fLigthGray.svg"} layout='fill' />
            </div>
            <div className='text-center w-48 p-2 dark:text-white'>{file.name}</div>
            <Menu model={items} popup ref={menu} id={`pop${file.id}`} />
            <div className='absolute bottom-0 right-0 hover:bg-gray-400 rounded-full dark:bg-gray-400' aria-controls={`pop${file.id}`} aria-haspopup
              onClick={(event) => { if (menu != null) menu.current.toggle(event) }}>
              <i className='pi pi-ellipsis-v text-gray-900' />
            </div>
          </div>
        )
      else if (file.is_pdf == 0 && file.is_video == 1)
        return (
          <div className='relative w-48 h-48 border border-gray-300 bg-gray-100 rounded-lg mx-2 my-2 dark:border-white dark:bg-gray-800'
            onDoubleClick={() => {
              //router.push({ pathname: '#', query: { id: file.id } })
            }}>
            <div className='relative w-24 h-24 mx-auto'>
              <Image src={"/folder/fDarkGray.svg"} layout='fill' />
            </div>
            <div className='text-center w-48 p-2 dark:text-white'>{file.name}</div>
            <Menu model={items} popup ref={menu} id={`pop${file.id}`} />
            <div className='absolute bottom-0 right-0 hover:bg-gray-400 rounded-full dark:bg-gray-400' aria-controls={`pop${file.id}`} aria-haspopup
              onClick={(event) => { if (menu != null) menu.current.toggle(event) }}>
              <i className='pi pi-ellipsis-v text-gray-900' />
            </div>
          </div>
        )
      else
        return (
          <div className='relative w-48 h-48 border border-gray-300 bg-gray-100 rounded-lg mx-2 my-2 dark:border-white dark:bg-gray-800'
            onDoubleClick={() => {
              //router.push({ pathname: '#', query: { id: file.id } })
            }}>
            <div className='relative w-24 h-24 mx-auto'>
              <Image src={"/folder/fLigthGray.svg"} layout='fill' />
            </div>
            <div className='text-center w-48 p-2 dark:text-white'>{file.name}</div>
            <Menu model={items} popup ref={menu} id={`pop${file.id}`} />
            <div className='absolute bottom-0 right-0 hover:bg-gray-400 rounded-full dark:bg-gray-400' aria-controls={`pop${file.id}`} aria-haspopup
              onClick={(event) => { if (menu != null) menu.current.toggle(event) }}>
              <i className='pi pi-ellipsis-v text-gray-900' />
            </div>
          </div>
        )

    case TIPO_INTERACTIVO:
      return (
        <div className='relative w-48 h-48 border border-gray-300 bg-gray-100 rounded-lg mx-2 my-2 dark:border-white dark:bg-gray-800 cursor-pointer ring-gray-300 hover:ring-2'
          onDoubleClick={() => {
            router.push({ pathname: '/admin/interactivos/equipos', query: { id: file.id } })
          }}>
          <div className='relative w-24 h-24 mx-auto'>
            <Image src={"/folder/fLigthBlue.svg"} layout='fill' />
          </div>
          <div className='text-center w-48 p-2 dark:text-white'>{file.name}</div>
          <Menu model={items} popup ref={menu} id={`pop${file.id}`} />
          <div className='absolute bottom-0 right-0 hover:bg-gray-400 rounded-full dark:bg-gray-400' aria-controls={`pop${file.id}`} aria-haspopup
            onClick={(event) => { if (menu != null) menu.current.toggle(event) }}>
            <i className='pi pi-ellipsis-v text-gray-900' />
          </div>
        </div>
      )
    case TIPO_PIDS:
      return (
        <div className='relative w-48 h-48 border border-gray-300 bg-gray-100 rounded-lg mx-2 my-2 dark:border-white dark:bg-gray-800 cursor-pointer ring-gray-300 hover:ring-2'
          onDoubleClick={() => {
            router.push({ pathname: '/admin/interactivos/procedures', query: { file: file.id } })
          }}>
          <div className='relative w-24 h-24 mx-auto'>
            <Image src={"/folder/fPurple.svg"} layout='fill' />
          </div>
          <div className='text-center w-48 p-2 dark:text-white'>{file.name}</div>
          <Menu model={items} popup ref={menu} id={`pop${file.id}`} />
          <div className='absolute bottom-0 right-0 hover:bg-gray-400 rounded-full dark:bg-gray-400' aria-controls={`pop${file.id}`} aria-haspopup
            onClick={(event) => { if (menu != null) menu.current.toggle(event) }}>
            <i className='pi pi-ellipsis-v text-gray-900' />
          </div>
        </div>
      )
    case TIPO_PFD:
      return (
        <div className='relative w-48 h-48 border border-gray-300 bg-gray-100 rounded-lg mx-2 my-2 dark:border-white dark:bg-gray-800 cursor-pointer ring-gray-300 hover:ring-2'
          onDoubleClick={() => {
            router.push({ pathname: '/admin/interactivos/procedures', query: { file: file.id } })
          }}>
          <div className='relative w-24 h-24 mx-auto'>
            <Image src={"/folder/fRed.svg"} layout='fill' />
          </div>
          <div className='text-center w-48 p-2 dark:text-white'>{file.name}</div>
          <Menu model={items} popup ref={menu} id={`pop${file.id}`} />
          <div className='absolute bottom-0 right-0 hover:bg-gray-400 rounded-full dark:bg-gray-400' aria-controls={`pop${file.id}`} aria-haspopup
            onClick={(event) => { if (menu != null) menu.current.toggle(event) }}>
            <i className='pi pi-ellipsis-v text-gray-900' />
          </div>
        </div>
      )
    case TIPO_PLANTA_VIRTUAL:
      return (
        <div className='relative w-48 h-48 border border-gray-300 bg-gray-100 rounded-lg mx-2 my-2 dark:border-white dark:bg-gray-800 cursor-pointer ring-gray-300 hover:ring-2'
          onDoubleClick={() => {
            router.push({ pathname: '/admin/interactivos/plantasvirtuales', query: { file: file.id } })
          }}>
          <div className='relative w-24 h-24 mx-auto'>
            <Image src={"/folder/fDarkGreen.svg"} layout='fill' />
          </div>
          <div className='text-center w-48 p-2 dark:text-white'>{file.name}</div>
          <Menu model={items} popup ref={menu} id={`pop${file.id}`} />
          <div className='absolute bottom-0 right-0 hover:bg-gray-400 rounded-full dark:bg-gray-400' aria-controls={`pop${file.id}`} aria-haspopup
            onClick={(event) => { if (menu != null) menu.current.toggle(event) }}>
            <i className='pi pi-ellipsis-v text-gray-900' />
          </div>
        </div>
      )

    default:
      return null;
  }
}

export default FolderItems