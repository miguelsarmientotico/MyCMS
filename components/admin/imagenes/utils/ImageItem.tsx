import React, { useRef } from 'react'
import Image from 'next/image';
import { Menu } from 'primereact/menu';
import { useRouter } from 'next/router';
import { ImagesEstructure, LevelEstructure } from 'types/UsefullTypes';
import { MenuItem } from 'primereact/menuitem';


interface PropsImageItem {
  image: ImagesEstructure;
  items: MenuItem[];
  openImage: () => void;
}
const ImageItem = ({ image, items, openImage }: PropsImageItem) => {
  const menu = useRef<any>(null);


  return (<button className='relative w-48 h-48 box-border pt-3 border-gray-100 bg-gray-100 rounded-lg mx-2 my-2 dark:border-white dark:bg-gray-400 cursor-pointer ring-gray-200 hover:ring-2 ring-2 hover:ring-4 focus:ring-4 focus:ring-blue-400 focus:outline-none dark:bg-opacity-5'>
    <div className='w-full h-full' onDoubleClick={openImage}>
      <div className='relative w-11/12 h-3/4 mx-auto '>
        <Image src={image.url} layout='fill' draggable={false} objectFit="cover" />
      </div>

    </div>
    <Menu model={items} popup ref={menu} id={`pop${image.id}`} />
    <div className='absolute bottom-0 right-0 hover:bg-gray-400 rounded-full dark:bg-gray-400' aria-controls={`pop${image.id}`} aria-haspopup
      onClick={(event) => { if (menu != null) menu.current.toggle(event) }}>
      <i className='pi pi-ellipsis-v text-gray-900' />
    </div>
  </button>
  )
}

export default ImageItem