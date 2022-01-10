import React, {useState} from 'react';
import Image from 'next/image';
import {Avatar} from 'primereact/avatar';
import { 
  ChevronRightIcon,
  CloudIcon,
} from '@heroicons/react/solid';
import { 
  FolderIcon,
} from '@heroicons/react/solid';
import Link from 'next/link';

interface LayoutProps{
  children: React.ReactNode|any
}
const LogoMain = () => {
  return (
    <div className="relative flex-none w-full bg-gray-500 h-14">
      <Image src="/favicon.ico" alt="icon" layout="fill" objectFit="cover" />
    </div>
  );
};

const ButtonMain = () => {
  return (
    <button className="flex items-center justify-center w-full h-12 bg-black border-2 border-black rounded-md">
      <FolderIcon className="w-full text-gray-500" />
    </button>
  );
};

const StateMain = () => {
  return (
    <div className="flex-none w-full h-16 bg-gray-400">
    </div>
  );
};

const ElementsMenu = [
  {
    name: "DOCUMENTOS",
    href: null,
    icon: null
  },
  {
    name: "Gestion de Documentos",
    href: "/admin/files/FileSection",
    icon: <CloudIcon className="h-6 " />
  },
  {
    name: "Gestion de Imagenes por Nivel",
    href: "/admin/imagelevel/ImageSection",
    icon: <CloudIcon className="h-6 "/>
  },
  {
    name: "Gestion de Iconos",
    href: "/admin/icons/IconSection",
    icon: <CloudIcon className="h-6 "/>
  },
  {
    name: "PROCEDIMIENTOS",
    href: null,
    icon: null,
  },
  {
    name: "Registrar Procedimiento",
    href: "/admin/registroplanos/registerProcedure",
    icon: <CloudIcon className="h-6 "/>
  },
  {
    name: "Registrar Map Types",
    href: "/admin/registroplanos/registerMapType",
    icon: <CloudIcon className="h-6 "/>
  },
  {
    name: "Registrar Map",
    href: "/admin/registroplanos/registerMap",
    icon: <CloudIcon className="h-6 " />
  },
  {
    name: "Registrar Categorias",
    href: "/admin/registroplanos/registerCategory",
    icon: <CloudIcon className="h-6 "/>
  },
  {
    name: "Registrar Shapes",
    href: "/admin/registroplanos/registerShape",
    icon: <CloudIcon className="h-6 "/>
  },
  {
    name: "Registrar Action",
    href: "/admin/registroplanos/registerAction",
    icon: <CloudIcon className="h-6 "/>
  },
  {
    name: "Registrar Section",
    href: "/admin/registroplanos/registerSection",
    icon: <CloudIcon className="h-6 "/>
  },
  {
    name: "USUARIOS",
    href: null,
    icon: null,
  },
  {
    name: "Registrar Usuarios",
    href: "/admin/users/usersManager",
    icon: <CloudIcon className="h-6 "/>
  },
  {
    name: "EQUIPOS INTERACTIVOS",
    href: null,
    icon: null,
  },
  {
    name: "Equipos Interactivos",
    href: "/equipments",
    icon: <CloudIcon className="h-6 "/>
  },
]

const MainMenu:React.FunctionComponent<LayoutProps> = ({children}) => {
  const [option, setOption] = useState<number>(children.type.key?children.type.key:1)
  console.log('children',children);
  console.log('children',children.type.key);
  return (
    <div className="relative">
      {
        /*
      <div className="absolute w-screen h-screen">
        <Image src="/templates/minimal3.jpg" alt="Logo" layout="fill" objectFit="contain" />
      </div>
         */
      }
      <div className="flex flex-row max-h-screen min-w-full min-h-screen ">
        {/**Primera Columna
          * Aplicacion
          */}
        <div className="flex flex-col flex-none w-auto min-h-full border-r-2 dark:bg-dark-option-general">

          {/**Logo de la Aplicacion*/}
          {/**Secciones de la Aplicacion*/}

          <div className="flex flex-col flex-none min-h-full w-72">
            <div className="relative flex-none w-full h-auto ">
              <div className="relative h-8 mx-1 ml-4 w-36 lg:ml-5 lg:mx-3 lg:my-5 lg:h-12 lg:w-44">
                <Image src="/img/logo3.png" alt="Logo" layout="fill" objectFit="contain" />
              </div>
            </div>
            {/**Admin*/}
            <div className="flex items-center flex-none w-full h-20 py-1 pl-6 pr-8 placeholder-gray-400 ">
              <div className="flex flex-row items-center w-full h-full bg-pantone-124 bg-opacity-10 rounded-xl dark:text-white dark:bg-pantone-3145 dark:bg-opacity-5">
                <div className="flex flex-row mx-5">
                  <Avatar label="A" className="" style={{ backgroundColor: '#9c27b0', color: '#ffffff' }} shape="circle" />
                </div>
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-bold dark:text-white">
                    MLP_INCO
                  </p>
                  <p className="text-xs dark:text-dark-text">
                    Admin
                  </p>
                </div>
              </div>
            </div>
            {/**Opciones de la Seccion*/}
            <div className="flex-grow w-full px-2 text-xs uppercase mt-7 space-y-1">
              <div>
                <nav className="w-full pl-2 space-y-1">
                  {
                    ElementsMenu.map((element:any, index:number)=> (
                      !element.href?
                        <span className="flex items-center w-full h-8 pl-4 font-semibold text-nunito dark:text-white">
                          {element.name}
                        </span>
                        :
                        <Link href={element.href}>
                          <button 
                            className={`${option === index ? 'bg-pantone-3145 bg-opacity-20 text-pantone-325 dark:text-pantone-3145':'text-pantone-cool-gray-10 dark:text-dark-text'} flex flex-row items-center w-11/12 h-12 pl-4 py-4 rounded-xl hover:bg-black hover:bg-opacity-10 text-nunito space-x-1 focus:outline-none dark:hover:bg-white dark:hover:bg-opacity-10`}
                            onClick={()=> setOption(index)}
                          >
                            {element.icon}
                            <span>
                              {element.name}
                            </span>
                          </button>
                        </Link>
                    ))
                  }
                </nav>
              </div>
            </div>
          </div>
        </div>
        <>
          {children}
        </>
      </div>
    </div>
  );
}

export default MainMenu;
