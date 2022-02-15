import React from 'react'
import { BreadcrumbStructure } from 'types/UsefullTypes';

const BreadManual = ({ bread }: any) => {


  return (
    <p className="px-3 text-base font-semibold text-ant-blue-500">
      {
        bread.map((step: BreadcrumbStructure, index: number) => {
          if (index == 0) {
            return (
              <span><i className="pi pi-home mr-1" />ANTAPACCAY </span>
            )
          } else {
            return (
              <span><i className="pi pi-chevron-right" />{step.name}</span>
            )
          }
        })
      }
    </p>)
}

export default BreadManual
