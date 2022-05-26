import React, { useRef } from 'react'
import Image from 'next/image';
import { Menu } from 'primereact/menu';
import { useRouter } from 'next/router';
import { LevelEstructure } from 'types/UsefullTypes';

interface PropsLevelItem {
  level: LevelEstructure;

}
const LevelItem = ({ level }: PropsLevelItem) => {
  const menu = useRef<any>(null);
  const router = useRouter();

  const items = [
    {
      label: 'Opciones',
      items: [{
        label: 'Abrir',
        icon: 'pi pi-folder-open',
        command: () => {
          router.push({
            pathname: '/admin/interactivos/navigation',
            query: { id: level.id }
          });
        }
      }],
    }
  ]
  return (<button className='relative w-48 h-48  border-gray-100 bg-gray-100 rounded-lg mx-2 my-2 dark:border-white dark:bg-gray-400 cursor-pointer ring-gray-200 hover:ring-2 ring-2 hover:ring-4 focus:ring-4 focus:ring-blue-400 focus:outline-none dark:bg-opacity-5'>
    <div className='relative w-48 h-48' onDoubleClick={() => {
      router.push({
        pathname: '/admin/interactivos/navigation',
        query: { id: level.id }
      })
    }}>
      <div className='relative w-24 h-24 mx-auto mt-3'>
        <Image src={"/folder/fDarkBlue.svg"} layout='fill' draggable={false} />
      </div>
      <div className='text-center w-48 px-2 py-1 dark:text-white text-sm'>{level.name}</div>
    </div>
    <Menu model={items} popup ref={menu} id={`pop${level.id}`} />
    <div className='absolute bottom-0 right-0 hover:bg-gray-400 rounded-full dark:bg-gray-400' aria-controls={`pop${level.id}`} aria-haspopup
      onClick={(event) => { if (menu != null) menu.current.toggle(event) }}>
      <i className='pi pi-ellipsis-v text-gray-900' />
    </div>
  </button>
  )
}

export default LevelItem