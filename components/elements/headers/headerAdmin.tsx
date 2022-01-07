import React, {useRef} from 'react';
import { 
  DotsVerticalIcon,
  BellIcon,
} from '@heroicons/react/solid';
import {Avatar} from 'primereact/avatar';
import {Menu} from 'primereact/menu';
const headerAdmin = () => {
  const menu = useRef<any>(null)
  const items = [
    {
      label: 'Inicio',
      command: () => {
        console.log('click');
      }
    },
    {
      separator:true
    },
    {
      label: 'Cerrar Sesion',
      command: () => {
        console.log('click');
      }
    },

  ];
  return (
    <>
      <div className="flex flex-row flex-none h-8 pr-4 space-x-5">
        {
          /*
             <button className="flex items-center justify-center w-8 h-8 bg-opacity-30">
             <BellIcon className="w-6 h-6 text-yellow-400" />
             </button>
             <button className="flex items-center justify-center w-8 h-8 bg-opacity-30">
             <DotsVerticalIcon className="w-6 h-6 " />
             </button>
           */
        }

        <Menu model={items} popup ref={menu} id="popup_menu" />
        <button className="flex items-center justify-center w-8 h-8 bg-opacity-30 focus:outline-none" onClick={(event)=>menu.current?.toggle(event)}>
          <Avatar label="A" className="" style={{ backgroundColor: '#9c27b0', color: '#ffffff' }} shape="circle" />
        </button>
      </div>
    </>
  ); 
}

export default headerAdmin;
