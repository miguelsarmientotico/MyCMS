import axios from "axios";
import { useEffect, useState } from "react";
import Image from 'next/image';
import Link from 'next/link';
import { useSession } from "next-auth/client";

const DocumentRow = ({ unitFileDataID, setModal, fileInfo }: any) => {
  const [session, loading] = useSession();

  /**
   * myData : Object con la información general del File (carpeta)
   * myFiles : Arreglo con los Files (carpeta/documentos) hijos del actual File (carpeta)
   */
  const [myData, setMyData] = useState<any>([]);
  const [myFiles, setMyFiles] = useState<any>([]);


  /**
   * Consumo de la API con el ID recabado desde la query enviada.
   * @param token Token requerido para el consumo de las API's del backend
   */
  const fetchData = (token: any) => {
    axios.get(process.env.apiURL + '/fileEspecific/' + unitFileDataID, {
      headers: {
        'Authorization': "Bearer " + token
      }
    })
      .then((res) => {
        console.log(res.data.data[0])
        setMyData(res.data.data[0]);
        setMyFiles(res.data.data[0].files)
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        console.log(myData);
        console.log(myFiles);
      })
  }

  useEffect(() => {
    if (session) {
      fetchData(session.accessToken);
    }
  }, [session, loading])

  return (
    <div className="flex flex-col flex-grow max-h-full min-h-full space-y-3">
      <div className="w-full h-auto p-3 rounded-lg bg-colorbottom2 bg-opacity-40 space-y-2">
        <p className="px-3 font-sans text-3xl font-bold text-green-600">{myData.name} </p>
      </div>
      <div className="flex-1 h-0 overflow-y-auto border border-gray-200 rounded-lg shadow-xl">
        <div className="flex flex-wrap justify-start flex-1 px-4 pt-4">
          {
            myFiles.map((unitFile: any) => {
              if (unitFile.documentType == 2) {
                return (
                  <button className="transform hover:scale-110 duration-500"
                    onClick={() => {
                      setModal(true);
                      fileInfo(unitFile);
                    }}>
                    <div className="flex flex-col w-32 h-48 mx-px my-4 rounded-lg shadow-2xl shadow-inner bg-colorbottom1 lg:w-44 lg:h-60">
                      <div className="relative flex items-center justify-center flex-1 w-full h-full ">
                        {
                          unitFile.cover_url ?
                            (<Image src={unitFile.cover_url} alt="Logo" layout="fill" objectFit="cover" className="rounded-tl-lg rounded-tr-lg" />) :
                            (<Image src="/img/document.png" alt="Logo" layout="fill" objectFit="cover" className="rounded-tl-lg rounded-tr-lg" />)
                        }
                      </div>
                      <div className="flex flex-col items-center justify-center flex-1 w-full h-full">
                        <div className="flex items-center justify-center h-1/5 ">
                          <p className="text-sm font-normal text-center text-white lg:font-semibold lg:text-base">
                            {unitFile.tag}
                          </p>
                        </div>
                        <div className="flex items-center justify-center hidden px-4 py-2 h-4/5">
                          <p className="items-center text-xs text-center text-white align-middle">
                            {unitFile.tag}
                          </p>
                        </div>
                      </div>
                    </div>
                  </button>
                )
              } else if (unitFile.documentType == 3) {
                return (
                  <button className="transform hover:scale-110 duration-500">
                    <Link href={{
                      pathname: "/video",
                      query: { id: unitFile.id }
                    }}>
                      <div className="w-40 h-40 mx-px my-4 shadow-2xl shadow-inner grid grid-rows-3 bg-colorbottom1 lg:w-60 lg:h-60">
                        <div className="relative flex items-center justify-center w-full h-full row-span-2 ">
                          {
                            unitFile.cover_url ?
                              (<Image src={unitFile.cover_url} alt="Logo" layout="fill" objectFit="cover" className="rounded-tl-lg rounded-tr-lg" />) :
                              (<Image src="/img/video.png" alt="Logo" layout="fill" objectFit="cover" className="rounded-tl-lg rounded-tr-lg" />)
                          }
                        </div>
                        <div className="flex flex-col items-center justify-center flex-1 w-full h-full">
                          <div className="flex items-center justify-center h-1/5 ">
                            <p className="text-base font-semibold text-center text-white">
                              {unitFile.tag}
                            </p>
                          </div>
                          <div className="flex items-center justify-center hidden px-4 py-2 h-4/5">
                            <p className="items-center text-xs text-center text-white align-middle">
                              {unitFile.tag}
                            </p>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </button>
                )
              }

            })
          }
        </div>
        <div className="flex flex-wrap px-4 pt-4 pb-4">
          {
            myFiles.map((section: any) => {
              if (section.documentType == 1) {
                return (
                  <Link href={{
                    pathname: "/document",
                    query: { id: section.id }
                  }}>
                    <button className="flex flex-col items-center justify-center h-auto transform hover:scale-110 duration-500 w-44">
                      <div className="relative w-32 h-32 mx-px my-4 ">
                        <Image src={section.icon_url} alt="Logo" layout="fill" objectFit="cover" className="rounded-full bg-colorbottom1" />
                      </div>
                      <div className="flex flex-col items-center justify-center flex-1 w-full h-full">
                        <div className="flex items-center justify-center h-1/5 ">
                          <p className="text-base font-semibold text-center text-black">
                            {section.name}
                          </p>
                        </div>
                        <div className="flex items-center justify-center hidden px-4 py-2 h-4/5">
                          <p className="items-center text-xs text-center align-middle text-blac">
                            {section.name}
                          </p>
                        </div>
                      </div>
                    </button>
                  </Link>
                )
              }
            })
          }
        </div>
      </div>
    </div>

  )
}

export default DocumentRow;
