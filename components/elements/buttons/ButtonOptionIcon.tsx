import React from 'react';
import { Popover, Menu, Transition } from '@headlessui/react'
import { Fragment } from 'react'
import {DotsHorizontalIcon} from '@heroicons/react/solid'
import type { FunctionsLevel } from 'types/fileManager'
import type { FunctionsFile } from 'types/fileManager'
import type { Level } from 'types/fileManager'
import type { ImageLevel } from 'types/fileManager'
import type { File } from 'types/fileManager'
import type { SelectLevelTemp } from 'types/fileManager'
import type { SelectFileTemp } from 'types/fileManager'
import type { Data } from 'types/fileManager'
import type { Response } from 'types/fileManager'
import type { EnlaceHistory } from 'types/fileManager'
import type { Enlace } from 'types/fileManager'

interface PropsButton {
  RefButton: React.RefObject<HTMLButtonElement>;
  functionsLevelOptions?: Level;
  functionsFileOptions?: File;
}

interface OptionsButton {
  name: string;
  functionName: (()=>void)
}

const ButtonOptionIcon = (props: PropsButton) => {
  const options:OptionsButton[] = [
    /**
    {
      name: 'Open',
      functionName: props.functionsLevelOptions!==undefined?props.functionsLevelOptions.DeleteLevel:props.functionsFileOptions!.DeleteFile
    },
    {
      name: 'Editar',
      functionName: props.functionsLevelOptions!==undefined?props.functionsLevelOptions.DeleteLevel:props.functionsFileOptions!.DeleteFile
    },
    {
      name: 'Configuracion',
      functionName: props.functionsLevelOptions!==undefined?props.functionsLevelOptions.DeleteLevel:props.functionsFileOptions!.DeleteFile
    },
    {
      name: 'Ver Info',
      functionName: props.functionsLevelOptions!==undefined?props.functionsLevelOptions.DeleteLevel:props.functionsFileOptions!.DeleteFile
    },
    {
      name: 'Remove',
      functionName: props.functionsLevelOptions!==undefined?props.functionsLevelOptions.DeleteLevel:props.functionsFileOptions!.DeleteFile
    },
     */
  ]
  return (
    <Menu 
      as="div" 
      className="absolute right-0 h-6 group-focus:visible" 
    >
      <div>
        <Menu.Button 
          className={`${props.RefButton.current?.focus===null?'opacity-100':'opacity-50'}
          text-black group bg-orange-700 p-0.5 rounded-md inline-flex items-center text-base font-medium hover:text-opacity-100 bg-gray-300 rounded-xl opacity-50 hover:opacity-100 focus:outline-none `}
        >
          <DotsHorizontalIcon 
            className="w-5 h-5 mx-auto my-auto text-gray-500 rounded-xl" 
          />
        </Menu.Button>
      </div>
      <Menu.Items 
        className="absolute z-10 w-56 mt-2 bg-white shadow-2xl top-4 origin-top-right divide-y divide-gray-100 rounded-md ring-1 ring-black ring-opacity-5 focus:outline-none"
        onFocus={()=>{
          props.RefButton.current?.focus()
        }}
      >
        <div className="px-1 py-1 bg-white shadow-2xl ">
          {
            options.map((item: OptionsButton, index:number) => {
              return (
                <Menu.Item>
                  <button
                    key={index}
                    onClick={()=>{
                      item.functionName()
                    }}
                    className="w-full pt-0.5 pb-1 pl-3 text-sm text-left hover:bg-gray-100"
                  >
                    {item.name}
                  </button>
                </Menu.Item>
              )
            })
          }
        </div>
      </Menu.Items>
    </Menu>
  )
}

export default ButtonOptionIcon;
