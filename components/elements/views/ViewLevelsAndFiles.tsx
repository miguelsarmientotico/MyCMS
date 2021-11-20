import React from 'react';
import type { Data } from 'types/fileManager'
import type { Level } from 'types/fileManager'
import type { File } from 'types/fileManager'
import { ButtonLevel } from '../../elements/buttons/ButtonLevel';
import { ButtonFile } from '../../elements/buttons/ButtonFile';

export const Datas:React.FC<Data> = ({response, functionsLevel, functionsFile }:Data) => {
  console.log(functionsLevel);
  console.log(functionsFile);
  if(!response) return <p>Loading...</p>
    return (
      <>
        {
          response?
          response.levels.map((level:Level, index:number)=>(
            <ButtonLevel 
              key={index} 
              id={level.id}
              name={level.name} 
              imgUrl={level.imgUrl}
              description={level.description}
              slug={level.slug}
              parent_id={level.parent_id} 
              files={level.files}
              status={level.status}
              images={level.images}
              levels={level.levels}
              functionsLevel={functionsLevel}
            />
          ))
          :
            null
        }
        {
          response?
          response.files.map((file:File, index:number)=>(
            <ButtonFile 
              key={index} 
              id={file.id}
              name={file.name}
              description={file.description}
              tag={file.tag} icon_url= {file.icon_url}
              cover_url= {file.cover_url}
              documentType= {file.documentType}
              file_url= {file.file_url}
              parent_id= {file.parent_id}
              level_id= {file.level_id}
              status= {file.status} files= {file.files}
              functionsFile={functionsFile}
            />
          )) :
            null
        }
      </>
    );
};
