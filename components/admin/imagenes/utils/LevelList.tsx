import React, { useRef } from 'react'
import Image from 'next/image';
import { Menu } from 'primereact/menu';
import { useRouter } from 'next/router';
import { LevelEstructure } from 'types/UsefullTypes';
import LevelItem from './LevelItem';
import ItemFile from 'components/admin/utils/ItemFile';
import { ICON_LEVEL } from 'types/ConstantesImage';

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
          <ItemFile
            key={level.id}
            id={level.id}
            name={level.name}
            imgSrc={ICON_LEVEL}
            items={items}
            redirect={() => {
              redirect(level);
            }} />
        )
      })
    }
  </>

}

export default LevelItem