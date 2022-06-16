import { useRouter } from 'next/router';
import React, { useEffect, useRef, useState } from 'react';
import { FilesStructure } from 'types/UsefullTypes';
import FileItem from './FileItem';

interface PropsFileList {
  files: FilesStructure[];
  openEdit: (file: FilesStructure) => void;
  openDelete: (file: FilesStructure) => void;
}
const FileList = ({ files, openDelete, openEdit }: PropsFileList) => {

  return (
    <>
      {
        files.map((file) => {
          const items = [
            {
              label: 'Opciones',
              items: [{
                label: 'Actualizar Tipo',
                icon: 'pi pi-pencil',
                command: () => {
                  openEdit(file);
                }
              },
              {
                label: 'Eliminar',
                icon: 'pi pi-trash',
                command: () => {
                  openDelete(file);
                }
              }]
            }
          ]
          return (
            <FileItem key={file.id} file={file} items={items} />
          )
        })
      }
    </>
  )
}

export default FileList;
