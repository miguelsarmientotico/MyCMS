import React, { useRef } from 'react'
import Image from 'next/image';
import { Menu } from 'primereact/menu';
import { LevelEstructure } from 'types/UsefullTypes';
import { MenuItem } from 'primereact/menuitem';
import { UtilItemFile } from './FileItem';

interface PropsLevelItem {
  level: LevelEstructure;
  items: MenuItem[];
  redirect: () => void;

}
const LevelItem = ({ level, items, redirect }: PropsLevelItem) => {
 
  return <UtilItemFile
    id={level.id}
    name={level.name}
    imgSrc="/folder/fDarkBlue.svg"
    isSelect={true}
    redirect={redirect}
    items={items}
  />

}

export default LevelItem