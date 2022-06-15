import React, { useRef } from 'react'
import Image from 'next/image';
import { Menu } from 'primereact/menu';
import { MenuItem } from 'primereact/menuitem';

interface PropsItemFile {
  id: number;
  name: string;
  items: MenuItem[];
  redirect: () => void;
  imgSrc: string;
  isSelect?: boolean;
}

const ItemFile = ({ id, name, items, redirect, imgSrc, isSelect = true }: PropsItemFile) => {
  const menu = useRef<any>(null);

  if (isSelect) {
    return (<button className='relative w-48 h-48 box-border pt-2 border-gray-100 bg-gray-100 rounded-lg mx-2 my-2 dark:border-white dark:bg-gray-400 cursor-pointer ring-gray-200 hover:ring-2 ring-2 hover:ring-4 focus:ring-4 focus:ring-blue-400 focus:outline-none dark:bg-opacity-5'>
      <div className='w-full h-full box-border' onDoubleClick={redirect}>

        <div className='relative w-24 h-24 mx-auto'>
          <Image src={imgSrc} layout='fill' draggable={false} />
        </div>

        <div className='text-center w-48 px-2 py-1 dark:text-white text-sm'>{name}</div>
      </div>
      <Menu model={items} popup ref={menu} id={`pop${id}`} />
      <div className='absolute bottom-0 right-0 hover:bg-gray-400 rounded-full dark:bg-gray-400' aria-controls={`pop${id}`} aria-haspopup
        onClick={(event) => { if (menu != null) menu.current.toggle(event) }}>
        <i className='pi pi-ellipsis-v text-gray-900' />
      </div>
    </button>
    )
  } else {
    return null;
  }



}

export default ItemFile