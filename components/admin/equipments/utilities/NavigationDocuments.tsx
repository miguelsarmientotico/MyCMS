import React, { useState, DragEvent, useRef, useEffect } from 'react'

import BreadCrumb, { EnumType, Item } from '../utilities/BreadCrumb';
import Levels from '../utilities/Levels';
import Files from '../utilities/Files';

interface PropsNavigationDocument {
  data: {
    files: any[];
    levels: any[];
  },
  navigation: (item: Item) => void,
  addDocument: (document: any[]) => void;
  isSelectDocument: (idDocument: any) => boolean;
  loading: boolean;
  children?:any
}

const NavigationDocuments = ({ data, navigation, addDocument, isSelectDocument, loading, children}: PropsNavigationDocument) => {

  return (
      <div>
        <div className='text-lg text-black dark:text-white font-semibold'>Seleccionar</div>
        <div className='border border-gray-400 rounded  p-4' style={{minHeight:"16rem"}}>
          <div className='mb-2'>
            {children}
          </div>
          {
            loading ? <div className='dark:text-white'>Cargando ...</div> :
              <div className=''>

                <Levels levels={data?.levels}
                  navigation={navigation} />

                <Files files={data?.files}
                  navigation={navigation}
                  addDocument={addDocument}
                  isSelectDocument={isSelectDocument} />
              </div>
          }
        </div>
      </div>
    
  )
}

export default NavigationDocuments
