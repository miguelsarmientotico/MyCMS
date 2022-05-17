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
  return (<div className='relative w-48 h-48 border border-gray-300 bg-gray-100 rounded-lg mx-2 my-2 dark:border-white dark:bg-gray-400 cursor-pointer ring-gray-300 hover:ring-2'>
    <div className='relative w-48 h-48' onDoubleClick={() => {
      router.push({
        pathname: '/admin/interactivos/navigation',
        query: { id: level.id }
      })
    }}>
      <div className='relative w-24 h-24 mx-auto'>
        <Image src={"/folder/fDarkBlue.svg"} layout='fill' />
      </div>
      <div className='text-center w-48 p-2 dark:text-white'>{level.name}</div>
    </div>
    <Menu model={items} popup ref={menu} id={`pop${level.id}`} />
    <div className='absolute bottom-0 right-0 hover:bg-gray-400 rounded-full dark:bg-gray-400' aria-controls={`pop${level.id}`} aria-haspopup
      onClick={(event) => { if (menu != null) menu.current.toggle(event) }}>
      <i className='pi pi-ellipsis-v text-gray-900' />
    </div>
  </div>
  )
}

export default LevelItem