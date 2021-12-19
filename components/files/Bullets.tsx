import React from 'react'
import { FilesStructure } from 'types/UsefullTypes'
import Link from 'next/link'
import Image from 'next/image'

const Bullets = ({files}:any) => {
  return (
    <div className="flex-1 w-full h-full lg:h-0">
      <div className="flex flex-wrap justify-center h-full px-4 pt-2 overflow-y-auto border border-gray-200 rounded-lg shadow-xl lg:pt-12">
        {
          files.map((file: FilesStructure) => {
            if (file.documentType == 1 || file.documentType == 0)
              return (
                <Link href={{
                  pathname: "/document",
                  query: { id: file.id }
                }}>
                  <button
                    key={file.id}
                    className="flex flex-col w-32 h-48 mx-px my-4 rounded-lg shadow-2xl z-90 bg-colorcard1 hover:bg-colorcardactivate1 transform hover:scale-105 lg:w-44 lg:h-60 duration-500 hover:z-100">
                    <div className="relative flex items-center justify-center flex-1 w-full h-full ">
                      {
                        file.icon_url ? (
                          <Image src={file.icon_url} alt="Logo" layout="fill" objectFit="contain" className="" />
                        ) : (
                          <Image src="/icon-temp/desc_equi.png" alt="Logo" layout="fill" objectFit="contain" className="" />
                        )
                      }
                    </div>
                    <div className="flex flex-col items-center justify-center flex-1 w-full h-full">
                      <div className="flex items-center justify-center pb-6 h-1/5">
                        <p className="text-sm font-normal text-center text-white lg:text-xl lg:font-semibold">
                          {file.name}
                        </p>
                      </div>
                      <div className="items-center justify-center hidden px-4 py-2 h-4/5">
                        <p className="items-center text-xs text-center text-white align-middle">
                          {file.description}
                        </p>
                      </div>
                    </div>
                  </button>
                </Link>
              )
          }
          )
        }
      </div>
    </div>
  )
}

export default Bullets
