import React from 'react';
import ButtonOptionIconImageIcon from '../../elements/buttons/ButtonOptionIconImageIcon';
import {EventClick} from 'components/elements/common/EventClick';
import Image from 'next/image';
import type { Level } from 'types/fileManager'
import { ContextMenu } from 'primereact/contextmenu';

const items = [
        {
            label: 'Users',
            icon: 'pi pi-fw pi-user',
            items: [
                { label: 'New',
                    icon: 'pi pi-fw pi-user-plus',

                },
                {
                    label: 'Delete',
                    icon: 'pi pi-fw pi-user-minus',

                },
                {
                    label: 'Search',
                    icon: 'pi pi-fw pi-users',
                    items: [
                        {
                            label: 'Filter',
                            icon: 'pi pi-fw pi-filter',
                            items: [
                                {
                                    label: 'Print',
                                    icon: 'pi pi-fw pi-print'
                                }
                            ]
                        },
                        {
                            icon: 'pi pi-fw pi-bars',
                            label: 'List'
                        }
                    ]
                }
            ]
        },
        {
            label: 'Events',
            icon: 'pi pi-fw pi-calendar',
            items: [
                {
                    label: 'Edit',
                    icon: 'pi pi-fw pi-pencil',
                    items: [
                        {
                            label: 'Save',
                            icon: 'pi pi-fw pi-calendar-plus'
                        },
                        {
                            label: 'Delete',
                            icon: 'pi pi-fw pi-calendar-minus'
                        }
                    ]
                },
                {
                    label: 'Archieve',
                    icon: 'pi pi-fw pi-calendar-times',
                    items: [
                        {
                            label: 'Remove',
                            icon: 'pi pi-fw pi-calendar-minus'
                        }
                    ]
                }
            ]
        },
        {
            separator: true
        },
        {
            label: 'Quit',
            icon: 'pi pi-fw pi-power-off'
        }
    ];

export const ButtonLevelImage:React.FC<Level> = (level: Level) => {
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  return (
    <>
    <button 
      onClick={(event) => EventClick(event, () => level.functionsLevel!.SelectLevel.function(level), () => level.functionsLevel!.OpenLevel.function(level), ()=>{event.preventDefault();console.log("lkfjal")})}
      className="relative flex flex-col items-center justify-center w-48 h-48 mt-6 ml-6 bg-gray-100 group rounded-xl ring-gray-200 ring-2 hover:ring-4 focus:ring-4 focus:ring-blue-400 focus:outline-none dark:bg-opacity-5"
      ref={buttonRef}
    >
      <div className="w-full py-5 h-4/5">
        <div className="relative w-full h-full ">
          <Image src="/folder/fDarkGray.svg" alt="Folder logo" layout="fill" objectFit="contain" />
        </div>
      </div>
      <div className="relative flex items-center justify-center w-11/12 rounded-xl h-1/5">
        <p className="text-xs font-medium text-center text-gray-600 truncate dark:text-white">
          {level.name} 
        </p>
        <ButtonOptionIconImageIcon 
          RefButton={buttonRef} 
          level={level}
        />
      </div>
    </button>
      </>
  );
};
