import { useRouter } from 'next/router';
import React from 'react'
import { FILE_CONTENT, LEVEL_CONTENT } from 'types/Constantes';
import { BreadCrumFull } from 'types/UsefullTypes';
interface PropsBreadCrum {
  breadcrum: BreadCrumFull[];
}

const BreadCrumFileAndLevel = ({ breadcrum }: PropsBreadCrum) => {
  const router = useRouter();
  return (
    <>
      {
        breadcrum?.map((step) => {
          return (
            <>
              <span className="pl-2 text-xs cursor-pointer dark:text-white" onClick={() => {
                if (step.type_data == 1) {
                  router.push({ pathname: "/admin/files/FileManager", query: { type: LEVEL_CONTENT, id: step.id } })
                } else {
                  router.push({ pathname: "/admin/files/FileManager", query: { type: FILE_CONTENT, id: step.id } })
                }
              }}>
                {step.name}
              </span>
              <span className="text-xs dark:text-white">
                <i className="pi pi-angle-right w-4 h-4" />
              </span>
            </>
          )
        })
      }
    </>
  )
}

export default BreadCrumFileAndLevel