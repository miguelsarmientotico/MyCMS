import axios from "axios";
import { useEffect, useState } from "react";
import Image from 'next/image';
import Link from 'next/link';
import { useSession } from "next-auth/client";
import { FileRecursiveStructure, FilesStructure } from "types/UsefullTypes";

const DocumentRow = ({ fileFolder, setOpenModal, setMyFile }: any) => {
  /**
   * myData : Object con la información general del File (carpeta)
   * myFiles : Arreglo con los Files (carpeta/documentos) hijos del actual File (carpeta)
   */
  const checkDocs = (files: any) => {
    let check = false;
    if (files) {
      for (let element of files) {
        let doc = parseInt(element.documentType)
        if ((doc > 1 && doc < 7) || doc == 1) {
          check = true;
          break
        } else if (doc == 1) {
          check = true;
          break
        }
      }
    }
    return check;
  }
  return (
    <>
      {
        checkDocs(fileFolder?.files) ?
          <div className="mt-3">
            <div className="w-full h-auto p-3 rounded-lg bg-colorbottom2 bg-opacity-30 space-y-2">
              <p className="px-3 font-sans text-3xl font-bold text-ant-blue-600">{fileFolder.name} </p>
            </div>
            <div className="flex-1">
              <div className="shadow overflow-hidden border border-gray-200 rounded-lg pl-4">
                {
                  fileFolder?.files?.map((file: FileRecursiveStructure) => {
                    if (file.documentType == 2) {
                      return (
                        <button className="transform hover:scale-110  transition duration-500 "
                          onClick={() => {
                            setOpenModal(true);
                            setMyFile(file);
                          }}>
                          <div className="flex flex-col mx-2 my-4 rounded-lg shadow-2xl bg-ant-blue-400 w-48 h-64 hover:bg-colorcardactivate1 duration-500">
                            <div className="relative flex items-center justify-center flex-1 h-1/2">
                              {
                                file.cover_url ?
                                  (<Image src={file.cover_url} alt="Logo" layout="fill" objectFit="cover" className="rounded-tl-lg rounded-tr-lg" />) :
                                  (<Image src="/img/document.png" alt="Logo" layout="fill" objectFit="cover" className="rounded-tl-lg rounded-tr-lg" />)
                              }

                            </div>
                            <div className="flex flex-col items-center justify-center flex-1 h-1/2 p-1">
                              <div className="flex items-center justify-center h-full">
                                <p className="text-sm font-semibold text-center overflow-y-auto text-white">
                                  {file.tag}
                                </p>
                              </div>
                            </div>
                          </div>
                        </button>
                      )
                    }
                  }
                  )
                }
                <div className="flex">
                  {
                    fileFolder?.files.map((folder: FileRecursiveStructure) => {
                      if (folder.documentType == 1) {
                        console.log(folder.name, folder.documentType)
                        return (
                          <Link href={{
                            pathname: "/document",
                            query: { id: folder.id }
                          }}>
                            <a
                              className="flex flex-col mx-2  w-48 h-48 my-4 rounded-lg shadow-2xl z-90 bg-colorcard1 hover:bg-colorcardactivate1 transform hover:scale-105 duration-500 hover:z-100">
                              <div className="relative flex items-center justify-center flex-1 w-full h-full">
                                {
                                  folder.icon_url ? (
                                    <Image src={folder.icon_url} alt="Logo" loader={() => { return folder.icon_url }} layout="fill" objectFit="contain" className="" />
                                  ) : (
                                    <Image src="/icon-temp/glo_term.png" loader={() => { return '/icon-temp/glo_term.png' }} alt="Logo" layout="fill" objectFit="contain" className="" />
                                  )
                                }
                              </div>
                              <div className="flex flex-col items-center justify-center flex-1 w-full h-full">
                                <div className="flex items-center justify-center pb-6 h-1/5 p-0.5">
                                  <p className="text-sm font-normal text-center text-white lg:text-xl lg:font-semibold">
                                    {folder.name}
                                  </p>
                                </div>
                                <div className="items-center justify-center hidden px-4 py-2 h-4/5">
                                  <p className="items-center text-xs text-center text-white align-middle">
                                    {folder.description}
                                  </p>
                                </div>
                              </div>
                            </a>
                          </Link>
                        )
                      }
                    })
                  }

                </div>
              </div>
            </div>
          </div> :
          null
      }
    </>
  )
}

export default DocumentRow;
