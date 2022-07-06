import { ArrowCircleRightIcon, DotsHorizontalIcon } from '@heroicons/react/outline'
import Image from 'next/image'
import { Menu } from 'primereact/menu'
import React, { useRef } from 'react'
import { LevelEstructure } from 'types/UsefullTypes'

interface PropsLevelOption {
  onEnter: (id: any) => void,
  level: LevelEstructure,
  setCurrent: React.Dispatch<React.SetStateAction<LevelEstructure | undefined>>,
  setViewModalEdit: React.Dispatch<React.SetStateAction<boolean>>,
  setViewModalDelete: React.Dispatch<React.SetStateAction<boolean>>
}
const LevelOptionBtn = ({ level, onEnter, setCurrent, setViewModalDelete, setViewModalEdit }: PropsLevelOption) => {
  const menu = useRef<any>(null);
  const options = [
    {
      label: 'Opciones',
      items: [
        {
          label: 'Abrir',
          icon: 'pi pi-folder-open',
          command: () => {
            onEnter(level.id)
          }
        },
        {
          label: 'Actualizar',
          icon: 'pi pi-pencil',
          command: () => {
            setCurrent({ ...level });
            setViewModalEdit(true);
          }
        },
        {
          label: 'Remover',
          icon: 'pi pi-trash',
          command: () => {
            setCurrent({ ...level });
            setViewModalDelete(true);
          }
        },
      ]
    }
  ]
  return (
    <div>
      <button className="relative flex flex-col items-center justify-center w-48 h-48 mt-6 ml-6 bg-gray-100 group rounded-xl ring-gray-200 ring-2 hover:ring-4 focus:ring-4 focus:ring-blue-400 focus:outline-none dark:bg-opacity-5"
        onDoubleClick={() => onEnter(level.id)}>
        <div className="w-full py-5 h-4/5">
          <div className="relative w-full h-full ">
            <Image src="/folder/fDarkBlue.svg" alt="Folder logo" layout="fill" objectFit="contain" />
          </div>
          <p className="text-xs font-medium text-center text-gray-600 truncate dark:text-white px-2 py-1">
            {level.name}
          </p>
        </div>
        <button className="absolute w-8 h-8 bg-white rounded-full bg-opacity-50 top-1/4 right-1 lg:hidden">
          <ArrowCircleRightIcon className="w-8 h-8 text-black" />
        </button>
        <div className="relative flex items-center justify-center w-11/12 rounded-xl h-1/5">
          <div className="absolute right-0 h-6 group-focus:visible">
            <Menu
              model={options}
              popup
              ref={menu}
              id="popup_menu"
              baseZIndex={10}
            />
            <button
              className={`text-black group bg-orange-700 p-0.5 inline-flex items-center text-base font-medium hover:text-opacity-100 bg-gray-300 rounded-xl opacity-50 hover:opacity-100 focus:outline-none `}
              onClick={(event) => menu.current?.toggle(event)}>
              <DotsHorizontalIcon
                className="w-5 h-5 mx-auto my-auto text-gray-500 rounded-xl"
              />
            </button>
          </div>
        </div>
      </button>
    </div>
  )
}

export default LevelOptionBtn