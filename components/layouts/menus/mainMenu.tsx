import React, {useState} from 'react';
import Image from 'next/image';
import { 
  ChevronRightIcon,
  CloudIcon,
} from '@heroicons/react/solid';
import { 
  FolderIcon,
} from '@heroicons/react/solid';
import Link from 'next/link';

interface LayoutProps{
  children: React.ReactNode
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
  const [option, setOption] = useState<number>(1)
  return (
    <div className="relative">
      <div className="flex flex-row max-h-screen min-w-full min-h-screen ">
        {/**Primera Columna
          * Aplicacion
          */}
        <div className="flex flex-col flex-none w-auto min-h-full border-r-2 ">

          {/**Logo de la Aplicacion*/}
          {/**Secciones de la Aplicacion*/}

          <div className="flex flex-col flex-none w-64 min-h-full bg-white">
            <div className="relative flex-none w-full h-14">

              <div className="absolute h-10 mx-1 ml-3 w-36 lg:ml-8 lg:mx-3 lg:my-2 lg:h-12 lg:w-44">
                <Image src="/img/logo3.png" alt="Logo" layout="fill" objectFit="contain" />
              </div>
            </div>
            {/**Nombre de la Seccion*/}
            <div className="flex items-center flex-none w-full h-16 pl-3 placeholder-gray-400 ">
              <span className="text-lg antialiased font-semibold tracking-wider font-nunito">
                Menu
              </span>
            </div>
            {/**Opciones de la Seccion*/}
            <div className="flex-grow w-full px-2 text-xs uppercase space-y-1">
              <div>
                <nav className="w-full pl-1 space-y-1">
                  {
                    ElementsMenu.map((element:any, index:number)=> (
                      !element.href?
                        <span className="flex items-center w-full h-8 text-nunito">
                          {element.name}
                        </span>
                        :
                        <Link href={element.href}>
                          <button 
                            className={`${option === index ? 'bg-black bg-opacity-20':''} flex flex-row items-center w-full h-8 pl-2 rounded hover:bg-black hover:bg-opacity-20 text-nunito space-x-1`}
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
