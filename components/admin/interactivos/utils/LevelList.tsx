import { useRouter } from 'next/router';
import React, { useEffect, useRef, useState } from 'react';
import { LevelEstructure } from 'types/UsefullTypes';
import LevelItem from './LevelItem';


interface PropsLevelList{
  levels: LevelEstructure[];
}
const LevelList= ({ levels }: PropsLevelList) => {

  const router = useRouter();

  const redirect = (level: LevelEstructure) => {
    router.push({
      pathname: '/admin/interactivos/navigation',
      query: { id: level.id }
    });
  }
  return (
    <>
      {
        levels.map((level: LevelEstructure) => {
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
          return <LevelItem key={level.id} level={level} items={items} redirect={() => {
            redirect(level);
          }} />
        })
      }
    </>
  )
}

export default LevelList;
