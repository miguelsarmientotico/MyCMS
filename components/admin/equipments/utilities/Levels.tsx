import React, { useState } from 'react'
import { EnumType, Item } from './BreadCrumb';

interface PropsLevels {
  levels: any[],
  navigation: (item: Item)=>void
}
const Levels = ({ levels, navigation }: PropsLevels) => {

  const handleNavigation = (id: any, name: any) => {
    navigation({
      id: id,
      type: EnumType.LEVEL,
      label: name,
    });
  }
  return (<div className=''>

    {levels?.map((item: any) => {
      return <p
        onClick={() => handleNavigation(item.id, item.name)}
        className="cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600  dark:text-white">
        <i className='pi pi-folder mr-1 text-gray-900 dark:text-white'></i>{item.name}
      </p>
    })}
  </div>)
}
export default Levels;