import React, { useState } from 'react'
import { ChevronRightIcon } from '@heroicons/react/outline';

export const enum EnumType {
  LEVEL = 1,
  FILE = 2,
  DOCUMENT = 3,
}
export const enum EnumTypeDocument {
  CONTENEDORA = 1,
  DOCUMENTO = 2,
}
export interface Item {
  label: string;
  id: any;
  type: EnumType
}

interface PropsBread {
  items: Item[],
  navigation: (index: number) => void
}

const BreadCrumb = ({ items, navigation }: PropsBread) => {

  return <div className="flex flex-wrap flex-row items-center space-x-1">
    {
      items.map((enlace, index) => {
        return (
          <div key={index} className="flex flex-row items-center space-x-1 mt-2 ml-2">
            {
              index !== 0 ?
                <span
                  className="text-xs dark:text-white"
                >
                  <ChevronRightIcon className="w-4 h-4" />
                </span>
                :
                null
            }
            <span
              className="text-xs cursor-pointer dark:text-white"
              onClick={() => navigation(index)}
            >
              {enlace.label}
            </span>
          </div>
        );
      })
    }
  </div>
}
export default BreadCrumb;