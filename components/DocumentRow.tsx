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
  console.log(fileFolder)
  const checkDocs = (files: any) => {
    console.log(files)
    let check = false;
    if (files) {
      for (let element of files) {
        console.log("outside", element)
        let doc = parseInt(element.documentType)
        if (doc > 1 && doc < 7) {
          check = true;
          console.log("insiede", element)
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
                        <button className="transform transition hover:scale-110 duration-500"
                          onClick={() => {
                            setOpenModal(true);
                            setMyFile(file);
                          }}>
                          <div className="flex flex-col mx-px my-4 rounded-lg shadow-2xl bg-ant-blue-400 w-44 h-60">
                            <div className="relative flex items-center justify-center flex-1 h-1/2">
                              {
                                file.cover_url ?
                                  (<Image src={file.cover_url} alt="Logo" layout="fill" objectFit="cover" className="rounded-tl-lg rounded-tr-lg" />) :
                                  (<Image src="/img/document.png" alt="Logo" layout="fill" objectFit="cover" className="rounded-tl-lg rounded-tr-lg" />)
                              }

                            </div>
                            <div className="flex flex-col items-center justify-center flex-1 h-1/2">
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
                  })
                }
              </div>
            </div>
          </div> :
          null
      }
    </>
  )
}

export default DocumentRow;
