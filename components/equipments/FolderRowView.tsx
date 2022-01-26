import React, { useRef } from 'react'
import Image from 'next/image';
import { Menu } from 'primereact/menu';
import { useRouter } from 'next/router';
import { TIPO_INTERACTIVO } from 'types/FolderTypes';
const FolderRowView = ({ file, items, tipos }: any) => {
  const menu = useRef<any>(null);
  const router = useRouter();
  return (
    <div className='relative w-48 h-48 border border-gray-300 bg-gray-100 rounded-lg mx-2 my-2 dark:border-white dark:bg-gray-800'
      onDoubleClick={() => {
        if (file.documentType == TIPO_INTERACTIVO)
          router.push({ pathname: '/equipments/equipment', query: { id: file.id } })
      }}>
      <div className='relative w-24 h-24 mx-auto'>
        {
          file.documentType == 10 ?
            <Image src={"/folder/fLigthBlue.svg"} layout='fill' /> :
            <Image src={"/folder/fLigthGray.svg"} layout='fill' />
        }
      </div>
      <div className='text-center w-48 p-2 dark:text-white'>{file.name}</div>
      <Menu model={items} popup ref={menu} id={`pop${file.id}`} />
      <div className='absolute bottom-0 right-0 hover:bg-gray-400 rounded-full' aria-controls={`pop${file.id}`} aria-haspopup
        onClick={(event) => { if (menu != null) menu.current.toggle(event) }}>
        <i className='pi pi-ellipsis-v text-gray-900' />
      </div>
    </div>
  )
}

export default FolderRowView
