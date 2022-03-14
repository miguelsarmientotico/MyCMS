import React, {useRef} from 'react';
import {  Menu } from 'primereact/menu'
import {DotsHorizontalIcon} from '@heroicons/react/solid'
import type { Level } from 'types/fileManager'
import type { File } from 'types/fileManager'

interface PropsButton {
  RefButton: React.RefObject<HTMLButtonElement>;
  level?: Level;
  file?: File;
}

interface OptionsButton {
  name: string;
  functionName: any;
  params?: any
}

const ButtonOptionIcon = (props: PropsButton) => {
  const menu = useRef<any>(null);
  const options = props.level ? [
    {
      label: 'Opciones',
      items: [
        {
          label: 'Abrir',
          icon: 'pi pi-folder-open',
          command: () => {
            props.level?.functionsLevel?.OpenLevel.function(props.level)
          }
        },
        {
          label: 'Actualizar',
          icon: 'pi pi-pencil',
          command: () => {
            props.level?.functionsLevel?.UpdateLevel.function(props.level?.functionsLevel?.UpdateLevel.args)
          }
        },
        {
          label: 'Remover',
          icon: 'pi pi-trash',
          command: () => {
            props.level?.functionsLevel?.DeleteLevel.function(props.level?.functionsLevel?.DeleteLevel.args)
          }
        },
      ]
    }
  ]
    :
      [
      {
        label: 'Opciones',
        items: [
          {
            label: 'Abrir',
            icon: 'pi pi-folder-open',
            command: () => {
              switch(props.file?.documentType){
                //0: carpeta iconos
                case 0:
                  console.log();
                break;
                //1: carpeta contenedora
                case 1:
                  props.file.functionsFile.OpenFile.function(props.file)
                break;
                //2: documento
                case 2:
                  props.file.functionsFile.OpenPDF.function(props.file.functionsFile.OpenPDF.args)
                break;
                //3: video
                case 3:
                  props.file.functionsFile.OpenVideo.function(props.file.functionsFile.OpenVideo.args)
                break;
                //4: modelo 3d
                case 4:
                  console.log();
                break;
                //5: imagen
                case 5:
                  props.file.functionsFile.OpenImage.function(props.file.functionsFile.OpenImage.args)
                break;
                //default: carpeta contenedora
                default:
                  console.log();
                break;

              }
            }
          },
          {
            label: 'Actualizar',
            icon: 'pi pi-pencil',
            command: () => {
              console.log("props",parseInt(props.file!.documentType.toString())===1)
              //if(props.file?.documentType===1){
              console.log("props function", props);
              const propsDocumentType = parseInt(props.file!.documentType.toString()); 
              if(propsDocumentType===1||propsDocumentType===0){
                props.file?.functionsFile?.UpdateFolder.function(props.file?.functionsFile?.UpdateFolder.args)
              }
              if(propsDocumentType===2){
                props.file?.functionsFile?.UpdateFile.function(props.file?.functionsFile?.UpdateFile.args)
              }
              if(propsDocumentType===3){
                props.file?.functionsFile?.UpdateFile.function(props.file?.functionsFile?.UpdateCommonFile.args)
              }
            }
          },
          {
            label: 'Remover',
            icon: 'pi pi-trash',
            command: () => {
              props.file?.functionsFile?.DeleteFile.function(props.file?.functionsFile?.DeleteFile.args)
            }
          },

        ]
      }
    ]
      /**
        {
name: 'Open',
functionName: props.functionsLevelOptions!==undefined?props.functionsLevelOptions.DeleteLevel:props.functionsFileOptions!.DeleteFile
},
{
name: 'Editar',
functionName: props.functionsLevelOptions!==undefined?props.functionsLevelOptions.DeleteLevel:props.functionsFileOptions!.DeleteFile
},
{
name: 'Configuracion',
functionName: props.functionsLevelOptions!==undefined?props.functionsLevelOptions.DeleteLevel:props.functionsFileOptions!.DeleteFile
},
{
name: 'Ver Info',
functionName: props.functionsLevelOptions!==undefined?props.functionsLevelOptions.DeleteLevel:props.functionsFileOptions!.DeleteFile
},
{
name: 'Remove',
functionName: props.functionsLevelOptions!==undefined?props.functionsLevelOptions.DeleteLevel:props.functionsFileOptions!.DeleteFile
},
       */
    

  return (
    <div
      className="absolute right-0 h-6 group-focus:visible"
    >
      <Menu 
        model={options} 
        popup 
        ref={menu} 
        id="popup_menu" 
        baseZIndex={10}
      />      
        <button 
          className={`${props.RefButton.current?.focus===null?'opacity-100':'opacity-50'}
          text-black group bg-orange-700 p-0.5 rounded-md inline-flex items-center text-base font-medium hover:text-opacity-100 bg-gray-300 rounded-xl opacity-50 hover:opacity-100 focus:outline-none `}
          onClick={(event)=>menu.current?.toggle(event)}
        >
          <DotsHorizontalIcon 
            className="w-5 h-5 mx-auto my-auto text-gray-500 rounded-xl" 
          />
        </button>
    </div>
  )
}

export default ButtonOptionIcon;

/*
    <Menu 
      as="div" 
      className="absolute right-0 h-6 group-focus:visible" 
    >
      <div>
        <Menu.Button 
          className={`${props.RefButton.current?.focus===null?'opacity-100':'opacity-50'}
          text-black group bg-orange-700 p-0.5 rounded-md inline-flex items-center text-base font-medium hover:text-opacity-100 bg-gray-300 rounded-xl opacity-50 hover:opacity-100 focus:outline-none `}
        >
          <DotsHorizontalIcon 
            className="w-5 h-5 mx-auto my-auto text-gray-500 rounded-xl" 
          />
        </Menu.Button>
      </div>
      <Menu.Items 
        className="absolute z-10 w-56 mt-2 bg-white shadow-2xl top-4 origin-top-right divide-y divide-gray-100 rounded-md ring-1 ring-black ring-opacity-5 focus:outline-none"
        onFocus={()=>{
          props.RefButton.current?.focus()
        }}
      >
        <div className="px-1 py-1 bg-white shadow-2xl ">
          {
            options.map((item: OptionsButton, index:number) => {
              return (
                <Menu.Item>
                  <button
                    key={index}
                    onClick={()=>{
                      item.functionName(item.params)
                    }}
                    className="w-full pt-0.5 pb-1 pl-3 text-sm text-left hover:bg-gray-100"
                  >
                    {item.name}
                  </button>
                </Menu.Item>
              )
            })
          }
        </div>
      </Menu.Items>
    </Menu>
 */

/*
[
    {
      name: 'Abrir',
      functionName: props.level?.functionsLevel?.OpenLevel.function,
      params:props.level
    },
    {
      name: 'Remover',
      functionName: props.level?.functionsLevel?.DeleteLevel.function,
      params:props.level?.functionsLevel?.DeleteLevel.args
    }
  ]
    :
      [
      {
        name: 'Abrir',
        functionName: props.file?.functionsFile?.OpenFile.function,
        params:props.file
      },
      {
        name: 'Remover',
        functionName: props.file?.functionsFile?.DeleteFile.function,
        params:props.file?.functionsFile?.DeleteFile.args
      },
    ]

 */
