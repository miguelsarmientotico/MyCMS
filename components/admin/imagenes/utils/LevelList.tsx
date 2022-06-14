import React, { useRef } from 'react'
import Image from 'next/image';
import { Menu } from 'primereact/menu';
import { useRouter } from 'next/router';
import { LevelEstructure } from 'types/UsefullTypes';
import LevelItem from './LevelItem';

interface PropsLevelList {
  levels: LevelEstructure[];

}
export const LevelList = ({ levels }: PropsLevelList) => {
  const router = useRouter();

  const redirect = (level: LevelEstructure) => {
    router.push({
      pathname: '/admin/imagenes',
      query: { id: level.id }
    });
  }

  return <>
    {
      levels?.map((level) => {
        const items = [
          {
            label: 'Opciones',
            items: [{
              label: 'Abrir',
              icon: 'pi pi-folder-open',
              command: () => {
                redirect(level);
              }
            }],
          }
        ]
        return (
          <LevelItem key={level.id} level={level} items={items} redirect={()=>{
            redirect(level);
          }}/>
        )
      })
    }
  </>

}

export default LevelItem