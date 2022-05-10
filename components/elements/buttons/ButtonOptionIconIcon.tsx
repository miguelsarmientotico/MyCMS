import React, {useRef} from 'react';
import {  Menu } from 'primereact/menu'
import {DotsHorizontalIcon} from '@heroicons/react/solid'
import type { IconFunction } from 'types/fileManager'

interface PropsButton {
  RefButton: React.RefObject<HTMLButtonElement>;
  iconfunction: IconFunction;
}

const ButtonOptionIconIcon = (props: PropsButton) => {
  const menu = useRef<any>(null);
  const options = [
    {
      label: 'Opciones',
      items: [
        {
          label: 'Abrir',
          icon: 'pi pi-folder-open',
          command: () => {
            props.iconfunction.functionsIcon.OpenIcon.function(props.iconfunction.functionsIcon.OpenIcon.args)
          }
        },
        {
          label: 'Eliminar',
          icon: 'pi pi-trash',
          command: () => {
            props.iconfunction.functionsIcon.DeleteIcon.function(props.iconfunction.functionsIcon.DeleteIcon.args)
          }
        },

      ]
    }
  ]

  return (
    <div
      className="absolute right-0 h-6 group-focus:visible" > <Menu 
        model={options} 
        popup 
        ref={menu} 
        id="popup_menu" 
        baseZIndex={10}
      />      
      <button 
        className={`${props.RefButton.current?.focus===null?'opacity-100':'opacity-50'}
          text-black group bg-orange-700 p-0.5 rounded-md inline-flex items-center text-base font-medium hover:text-opacity-100 bg-gray-300 rounded-xl opacity-50 hover:opacity-100 focus:outline-none `}
        onClick={(event)=>menu.current?.toggle(event)}
      >
        <DotsHorizontalIcon 
          className="w-5 h-5 mx-auto my-auto text-gray-500 rounded-xl" 
        />
      </button>
    </div>
  )
}

export default ButtonOptionIconIcon;
