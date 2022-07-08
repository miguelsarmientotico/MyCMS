import React, { useState } from 'react'
import { LEVEL_ROOT_ID } from 'types/Constantes';
import { ChevronRightIcon } from '@heroicons/react/outline';
import CustomPDFViewer from 'components/utils/CustomPDFViewer';
import { EnumType, EnumTypeDocument, Item } from './BreadCrumb';
import { CustomButton } from './Files';
import CustomInputSearch from 'components/evaluations/admin/forms/CustomInputSearch';
import FilesSearch from './FilesSearch';




interface PropsSerachDocuments {
  onSubmit: (value: string)=>void,
  search: string;
  loading: boolean;
  files: any[]
  addDocument: (document: any[]) => void;
  isSelectDocument: (idDocument: any) => boolean;
}

const SearchDocuments = ({search, files, loading, onSubmit, addDocument, isSelectDocument }: PropsSerachDocuments) => {

  return <>
    <div>
        <div className='text-lg text-black dark:text-white font-semibold'>Buscar</div>
        <div className='border border-gray-400 rounded  p-4' style={{ minHeight: "16rem" }}>
          <CustomInputSearch onSubmit={onSubmit} />

          <div className='overflow-y-auto '>
            {search && <div className='text-sm font-semibold mt-2 dark:text-white ' >filtro = "{search}" </div>}
            <div className=''>
              {
                loading ? <div className='dark:text-white'>Cargando ...</div> :
                  <div className='' >

                    {search && <div className='text-sm font-semibold mb-2 dark:text-white ' >Resultados: {files.length}</div>}

                    <div className='max-h-96 overflow-x-auto' >
                      <FilesSearch
                        files={files}
                        addDocument={addDocument}
                        isSelectDocument={isSelectDocument}
                      />
                    </div>
                  </div>
              }

            </div>
          </div>
        </div>
      </div>
  
  </>
}

export default SearchDocuments;



