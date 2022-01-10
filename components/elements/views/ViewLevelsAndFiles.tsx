import React from 'react';
import type { Data } from 'types/fileManager'
import type { Level } from 'types/fileManager'
import type { File } from 'types/fileManager'
import { ButtonLevel } from '../../elements/buttons/ButtonLevel';
import { ButtonFile } from '../../elements/buttons/ButtonFile';

export const Datas:React.FC<Data> = (data:Data) => {
  if(!data.response) return <p>Loading...</p>
    return (
      <>
        {
          data.response?
          data.response.levels?.map((level:Level, index:number)=>(
            <ButtonLevel 
              key={index} 
              level={{
                ...level,
                functionsLevel: (data.functionsLevel)
              }}
            />
          ))
          :
            null
        }
        {
          data.response?
          data.response.files?.map((file:File, index:number)=>(
            <ButtonFile 
              key={index} 
              file={{
                ...file,
                functionsFile: (data.functionsFile)
              }}
            />
          )) 
          :
            null
        }
      </>
    );
};
