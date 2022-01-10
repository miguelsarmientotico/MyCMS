import React from 'react';
import type { DataImage } from 'types/fileManager'
import type { Level } from 'types/fileManager'
import type { ImageLevel } from 'types/fileManager'
import { ButtonLevelImage } from '../../elements/buttons/ButtonLevelImage';
import { ButtonImage } from '../../elements/buttons/ButtonImage';

export const DatasImage:React.FC<DataImage> = (data:DataImage) => {
  if(!data.response) return <p>Loading...</p>
    return (
      <>
        {
          data.response?
          data.response.levels.map((level:Level, index:number)=>(
            <ButtonLevelImage 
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
              functionsLevel={data.functionsLevel}
            />
          ))
          :
            null
        }
        {
          data.response?
          data.response.images?.map((image:ImageLevel, index:number)=>(
            <ButtonImage
              key={index} 
              id={image.id}              
              level_id={image.level_id}
              name={image.name}
              url={image.url}
              format={image.format}
              status={image.status}
              functionsImage={data.functionsImage}
            />
          )) :
            null
        }
      </>
    );
};
