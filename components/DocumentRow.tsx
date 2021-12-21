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
            <div className="w-full h-auto p-3 rounded-lg bg-colorbottom2 bg-opacity-40 space-y-2">
              <p className="px-3 font-sans text-3xl font-bold text-green-600">{fileFolder.name} </p>
            </div>
            <div className="flex-1">
              <div className="shadow overflow-hidden border border-gray-200 rounded-lg">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-5/12" >
                        Nombres
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-4/12" >
                        Código INCO
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {
                      fileFolder?.files?.map((file: FileRecursiveStructure) => {
                        if (file.documentType == 2) {
                          return (
                            <tr className="cursor-pointer" onClick={() => {
                              setOpenModal(true);
                              setMyFile(file);
                            }}>
                              <td className="px-6 py-4">
                                <div className="text-gray-700"><i className="pi pi-file-pdf" /> {file.description}</div>
                              </td>
                              <td className="px-6 py-4 text-gray-500">
                                <div className=" text-gray-900">{file.code_secondary}</div>
                              </td>
                            </tr>
                          )
                        }
                      })
                    }
                  </tbody>
                </table>
              </div>
            </div>
          </div> :
          null
      }
    </>
  )
}

export default DocumentRow;
