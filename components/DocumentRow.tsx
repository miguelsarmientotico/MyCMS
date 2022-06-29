import Image from 'next/image';
import Link from 'next/link';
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
        }
      }
    }
    return check;
  }
  const checkDocuments = (files: any) => {
    let check = false;
    if (files) {
      for (let element of files) {
        let doc = parseInt(element.documentType)
        if (doc == 2) {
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
            <div className="w-full h-auto p-3 rounded-lg bg-goldf-blue-hard bg-opacity-80 space-y-2">
              <p className="px-3 font-sans text-xl font-bold text-white">{fileFolder.name} </p>
            </div>
            <div className="flex-1">
              <div className="shadow overflow-hidden border border-gray-200 rounded-lg">
                {
                  checkDocuments(fileFolder?.files) ?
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
                    : null
                }

                <div className="p-5 flex flex-wrap">
                  {
                    fileFolder?.files.map((folder: FileRecursiveStructure) => {
                      if (folder.documentType == 1)
                        return (
                          <Link href={{
                            pathname: "/document",
                            query: { id: folder.id }
                          }}>
                            <a
                              className="flex flex-col w-52 mx-px my-4 rounded-lg shadow-2xl z-90 bg-goldf-yellow-var hover:bg-goldf-green-xlight transform hover:scale-105 duration-500 hover:z-100">
                              <div className="relative w-32 h-32 flex mx-auto">
                                {
                                  folder.icon_url ? (
                                    <Image src={folder.icon_url} alt="Logo" loader={() => { return folder.icon_url }} layout="fill" objectFit="contain" className="" />
                                  ) : (
                                    <Image src="/icon-temp/desc_equi.png" loader={() => { return '/icon-temp/desc_equi.png' }} alt="Logo" layout="fill" objectFit="contain" className="" />
                                  )
                                }
                              </div>
                              <div className="flex flex-col items-center justify-center flex-1 w-full h-full">
                                <div className="flex items-center justify-center pb-6 h-1/5">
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
