import React from 'react';
import type { DataIcon } from 'types/fileManager'
import type { Icon } from 'types/fileManager'
import type { Level } from 'types/fileManager'
import type { ImageLevel } from 'types/fileManager'
import { ButtonLevel } from '../../elements/buttons/ButtonLevel';
import { ButtonIcon } from '../../elements/buttons/ButtonIcon';

export const DatasIcon:React.FC<DataIcon> = (data:DataIcon) => {
  console.log('data',data);
  if(!data.response) return <p>Loading...</p>
    return (
      <>
        {
          data.response?
          data.response.data?.map((icon:Icon, index:number)=>(
            <ButtonIcon
              key={index} 
              icon={icon}              
              functionsIcon={data.functionsIcon}
            />
          )) :
            null
        }
      </>
    );
};
