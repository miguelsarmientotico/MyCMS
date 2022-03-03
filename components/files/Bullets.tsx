import React, { useEffect } from 'react'
import { FilesStructure } from 'types/UsefullTypes'
import Link from 'next/link'
import Image from 'next/image'
import { TIPO_INTERACTIVO, TIPO_PFD, TIPO_PIDS, TIPO_INTERACTIVO_DE_PROCEDIMIENTO, TIPO_TROUBLESHOOTING, TIPO_BUILDER, TIPO_SISTEMA_EVALUACION } from 'types/FolderTypes';
import { useSession } from 'next-auth/client';
import { useRouter } from 'next/router';

const Bullets = ({ files }: any) => {
  const [session, loading] = useSession();
  
  function link_sistema_evaluacion() {
    if (session?.rol == 'admin') {
      return { path: "/evaluacion/admin/QuestionManager", query: {} };
    } else {
      return { path: "/evaluacion/EvaluacionExamenes", query: {} };
    }
  }
  const link_tipo_documento = (documentType: any, file: FilesStructure) => {

    switch (parseInt(documentType)) {
      case TIPO_SISTEMA_EVALUACION:
        return link_sistema_evaluacion();
      case TIPO_INTERACTIVO:
        return { path: "/interactivo", query: { id: file.id } }
      case TIPO_PFD:
        return { path: "/interactivo/pfd", query: { id: file.id } }
      case TIPO_PIDS:
        return { path: "/interactivo/pid", query: { id: file.id } }
      case TIPO_INTERACTIVO_DE_PROCEDIMIENTO:
        return { path: "", query: { id: file.id } }
      case TIPO_TROUBLESHOOTING:
        return { path: "/troubleshooting", query: { id: file.id } }
      case TIPO_BUILDER:
        return { path: "/build/BuildContainer", query: { id: file.id, type: 1 } }
      default: {
        if (file.is_pdf && !file.is_video)
          return { path: "/document", query: { id: file.id } }
        else if (!file.is_pdf && file.is_video)
          return { path: "/video/multimedia", query: { id: file.id } }
        else
          return { path: "/document", query: { id: file.id } }
      }
    }
  }
 
  if (!files) {
    return (
      <div className="w-full">
        <div className="pt-5 mx-auto max-w-lg sm:max-w-xl lg:max-w-3xl xl:max-w-4xl 2xl:max-w-6xl px-6">
          <div className="flex flex-wrap pb-10">
            NO HAY DOCUMENTOS QUE MOSTRAR
          </div>
        </div>
      </div>
    )
  }

  const router = useRouter()
  if(router.route == "/main"){
    return (
      <div className="flex-1 w-full h-full lg:h-0">
        <div className="flex flex-wrap justify-center h-full px-4 pt-2 overflow-y-auto border border-gray-200 rounded-lg shadow-xl lg:pt-12">
          {
            files.map((file: FilesStructure) => {
              if (file.documentType == 1 || file.documentType == 0 || file.documentType >= 7) {
                const resp = link_tipo_documento(file.documentType, file);
                return (
                  <Link href={{
                    pathname: resp.path,
                    query: resp.query
                  }}>
                    <a
                      key={file.id}
                      className="flex flex-col w-32 h-48 mx-px my-4 rounded-lg shadow-2xl z-90 bg-colorcard1 hover:bg-colorcardactivate1 transform lg:w-44 lg:h-60 duration-500 hover:z-100">
                      <div className="relative flex items-center justify-center flex-1 w-full h-full ">
                        {
                          file.icon_url ? (
                            <Image src={file.icon_url} alt="Logo" loader={() => { return file.icon_url }} layout="fill" objectFit="contain" className="" />
                          ) : (
                            <Image src="/icon-temp/desc_equi.png" loader={() => { return '/icon-temp/desc_equi.png' }} alt="Logo" layout="fill" objectFit="contain" className="" />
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
                    </a>
  
                  </Link>
  
                )
              }
            })
          }
          {/* redirection rut-op */}
          <Link href="https://rut-op-antapaccay.manualinteractivo.com">
            <a className="flex flex-col w-32 h-48 mx-px my-4 rounded-lg shadow-2xl z-90 bg-colorcard1 hover:bg-colorcardactivate1 transform lg:w-44 lg:h-60 duration-500 hover:z-100">
              <div className="relative flex items-center justify-center flex-1 w-full h-full ">
                <Image src="/icon-temp/proc_mant.png" loader={() => { return '/icon-temp/proc_mant.png' }} alt="Logo" layout="fill" objectFit="contain" className="" />
              </div>
              <div className="flex flex-col items-center justify-center flex-1 w-full h-full">
                <div className="flex items-center justify-center pb-6 h-1/5">
                  <p className="text-sm font-normal text-center text-white lg:text-xl lg:font-semibold">RUT-OP</p>
                </div>
              </div>
            </a>
          </Link>
        </div>
      </div>
    )
  }
  return (
    <div className="flex-1 w-full h-full lg:h-0">
      <div className="flex flex-wrap justify-center h-full px-4 pt-2 overflow-y-auto border border-gray-200 rounded-lg shadow-xl lg:pt-12">
        {
          files.map((file: FilesStructure) => {
            if (file.documentType == 1 || file.documentType == 0 || file.documentType >= 7) {
              const resp = link_tipo_documento(file.documentType, file);
              return (
                <Link href={{
                  pathname: resp.path,
                  query: resp.query
                }}>
                  <a
                    key={file.id}
                    className="flex flex-col w-32 h-48 mx-px my-4 rounded-lg shadow-2xl z-90 bg-colorcard1 hover:bg-colorcardactivate1 transform lg:w-44 lg:h-60 duration-500 hover:z-100">
                    <div className="relative flex items-center justify-center flex-1 w-full h-full ">
                      {
                        file.icon_url ? (
                          <Image src={file.icon_url} alt="Logo" loader={() => { return file.icon_url }} layout="fill" objectFit="contain" className="" />
                        ) : (
                          <Image src="/icon-temp/desc_equi.png" loader={() => { return '/icon-temp/desc_equi.png' }} alt="Logo" layout="fill" objectFit="contain" className="" />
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
                  </a>

                </Link>

              )
            }
          })
        }
      </div>
    </div>
  )

  
}

export default Bullets
