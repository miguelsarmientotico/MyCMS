import { ArrowCircleRightIcon, DotsHorizontalIcon } from '@heroicons/react/outline'
import Image from 'next/image'
import { Menu } from 'primereact/menu'
import React, { useRef } from 'react'
import { LevelEstructure } from 'types/UsefullTypes'
const InteractiveOptionBtn = ({ item }: any) => {
  return (
    <div>
      <button className="relative flex flex-col items-center justify-center w-48 h-48 mt-6 ml-6 bg-gray-100 group rounded-xl ring-gray-200 ring-2 hover:ring-4 focus:ring-4 focus:ring-blue-400 focus:outline-none dark:bg-opacity-5">
        <div className="w-full py-5 h-4/5">
          <div className="relative w-full h-full ">
            <Image src="/folder/fBlack.svg" alt="Folder logo" layout="fill" objectFit="contain" />
          </div>
          <p className="text-xs font-medium text-center text-gray-600 truncate dark:text-white px-2 py-1">
            {item.name}
          </p>
        </div>
        <button className="absolute w-8 h-8 bg-white rounded-full bg-opacity-50 top-1/4 right-1 lg:hidden">
          <ArrowCircleRightIcon className="w-8 h-8 text-black" />
        </button>
        <div className="relative flex items-center justify-center w-11/12 rounded-xl h-1/5">
          <div className="absolute right-0 h-6 group-focus:visible">
          </div>
        </div>
      </button>
    </div>
  )
}

export default InteractiveOptionBtn