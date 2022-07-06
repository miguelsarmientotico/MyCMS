import { ArrowCircleRightIcon, DotsHorizontalIcon } from '@heroicons/react/outline'
import Image from 'next/image'
import { Menu } from 'primereact/menu'
import React, { useRef } from 'react'
import { TIPO_DOCUMENTO_ARCHIVO } from 'types/FolderTypes'
import { FilesStructure } from 'types/UsefullTypes'

interface PropsFileOption {
  file: FilesStructure,
  setCurrent: React.Dispatch<React.SetStateAction<FilesStructure | undefined>>,
  setViewModalEdit: React.Dispatch<React.SetStateAction<boolean>>,
  setViewModalDelete: React.Dispatch<React.SetStateAction<boolean>>,
  setViewModalDetail: React.Dispatch<React.SetStateAction<boolean>>
}

const FileOptionBtn = ({ file, setCurrent, setViewModalDelete, setViewModalDetail, setViewModalEdit }: PropsFileOption) => {
  const menu = useRef<any>(null);
  const options = [
    {
      label: 'Opciones',
      items: [
        {
          label: 'Abrir',
          icon: 'pi pi-folder-open',
          command: () => {
            setViewModalDetail(true);
            setCurrent(file);
          }
        },
        {
          label: 'Actualizar',
          icon: 'pi pi-pencil',
          command: () => {
            setCurrent(file);
            setViewModalEdit(true)
          }
        },
        {
          label: 'Remover',
          icon: 'pi pi-trash',
          command: () => {
            setCurrent({ ...file });
            setViewModalDelete(true);
          }
        },
      ]
    }
  ]

  return (
    <div>
      <button className="relative flex flex-col items-center justify-center w-48 h-48 mt-6 ml-6 bg-gray-100 group rounded-xl ring-gray-200 ring-2 hover:ring-4 focus:ring-4 focus:ring-blue-400 focus:outline-none dark:bg-opacity-5">
        <div className="w-full py-5 h-4/5">
          <div className="relative w-full h-full ">
            {
              file.documentType == TIPO_DOCUMENTO_ARCHIVO ?
                <Image src="/file/pdf.svg" alt="Folder logo" layout="fill" objectFit="contain" />
                :
                <Image src="/file/multimedia.svg" alt="Folder logo" layout="fill" objectFit="contain" />
            }

          </div>
          <p className="text-xs font-medium text-center text-gray-600 truncate dark:text-white px-2 py-1">
            {file?.documentType == TIPO_DOCUMENTO_ARCHIVO ? file.description : file.tag}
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

export default FileOptionBtn