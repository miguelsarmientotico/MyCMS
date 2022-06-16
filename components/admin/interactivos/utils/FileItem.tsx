import React, { useRef } from 'react'
import Image from 'next/image';
import { Menu } from 'primereact/menu';
import { FilesStructure } from 'types/UsefullTypes';
import { MenuItem } from 'primereact/menuitem';
import { typeDocumentImgItemsRedirect } from './RedirectTypeFile';

interface PropsItemFile {
  id: number;
  name: string;
  items: MenuItem[];
  redirect: () => void;
  imgSrc: string;
  isSelect?: boolean;
}

export const UtilItemFile = ({ id, name, items, redirect, imgSrc, isSelect = true }: PropsItemFile) => {
  const menu = useRef<any>(null);

  const ImageFile = () => {
    return <>
      <div className='relative w-24 h-24 mx-auto'>
        <Image src={imgSrc} layout='fill' draggable={false} />
      </div>

      <div className='text-center w-48 px-2 py-1 dark:text-white text-sm'>{name}</div></>
  }
  const MenuFile = () => {
    return <>
      <Menu model={items} popup ref={menu} id={`pop${id}`} />
      <div className='absolute bottom-0 right-0 hover:bg-gray-400 rounded-full dark:bg-gray-400' aria-controls={`pop${id}`} aria-haspopup
        onClick={(event) => { if (menu != null) menu.current.toggle(event) }}>
        <i className='pi pi-ellipsis-v text-gray-900' />
      </div>
    </>
  }

  if (isSelect) {
    return (<button className='relative w-48 h-48 box-border pt-2 border-gray-100 bg-gray-100 rounded-lg mx-2 my-2 dark:border-white dark:bg-gray-400 cursor-pointer ring-gray-200 hover:ring-2 ring-2 hover:ring-4 focus:ring-4 focus:ring-blue-400 focus:outline-none dark:bg-opacity-5'>
      <div className='w-full h-full box-border' onDoubleClick={redirect}>
        <ImageFile />
      </div>
      <MenuFile />
    </button>
    )
  } else {
    return (<div className='relative w-48 h-48 box-border pt-2 border-gray-100 bg-gray-100 rounded-lg mx-2 my-2 dark:border-white dark:bg-gray-400  ring-gray-200 ring-2  dark:bg-opacity-5'>
      <div className='w-full h-full box-border'>
        <ImageFile />
      </div>
      <MenuFile />
    </div>
    )
  }
}

interface PropsFileItem {
  file: FilesStructure;
  items: MenuItem[]
}

const FileItem = ({ file, items }: PropsFileItem) => {

  const redirectType = typeDocumentImgItemsRedirect(file, items);

  if (redirectType) {
    const { isRedirect, redirect, imgSrc } = redirectType;

    return (<UtilItemFile
      id={file.id}
      name={file.name}
      items={items}
      redirect={redirect}
      imgSrc={imgSrc}
      isSelect={isRedirect}
    />)
  }
  return null;

}

export default FileItem