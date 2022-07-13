import React, { useState } from 'react';
import IconAdmin from '../../elements/headers/iconAdmin';
import HeaderAdmin from '../../elements/headers/headerAdmin';
import Image from 'next/image';
import { Avatar } from 'primereact/avatar';
import HeaderMenu from 'components/elements/headers/headerMenu';
import {
  ChevronRightIcon,
  CloudIcon,
} from '@heroicons/react/solid';
import {
  FolderIcon,
} from '@heroicons/react/solid';
import { MenuIcon } from '@heroicons/react/outline';
import Link from 'next/link';
import SidebarMenu from 'components/elements/sidebar/sidebarMenu';
import { useRouter } from 'next/router';
import useCustomSession from 'hooks/useCustomSession';
import Head from 'next/head';


interface LayoutProps {
  children: React.ReactNode | any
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
    name: "GENERAL",
    href: null,
    icon: null
  },
  {
    name: "Dashboard",
    href: "/admin/Dashboard2",
    icon: <CloudIcon className="h-6 " />
  },
  {
    name: "DOCUMENTOS",
    href: null,
    icon: null
  },
  {
    name: "Gestión de Documentos",
    href: "/admin/files/FileManager",
    icon: <CloudIcon className="h-6 " />
  },
  {
    name: "Gestión de Imágenes por Nivel",
    href: "/admin/imagelevel/ImageSection",
    icon: <CloudIcon className="h-6 " />
  },
  {
    name: "Gestión de Iconos",
    href: "/admin/icons/IconSection",
    icon: <CloudIcon className="h-6 " />
  },
  /*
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
   */
  {
    name: "USUARIOS",
    href: null,
    icon: null,
  },
  {
    name: "Registrar Usuarios",
    href: "/admin/users/usersManager",
    icon: <CloudIcon className="h-6 " />
  },
  {
    name: "COMPONENTES INTERACTIVOS",
    href: null,
    icon: null,
  },
  {
    name: "Interactivos",
    href: "/admin/interactivos/navigation",
    icon: <CloudIcon className="h-6 " />
  },

]

const MainMenu: React.FunctionComponent<LayoutProps> = ({ children }) => {
  const { session, router } = useCustomSession("/login");

  const [option, setOption] = useState<number>(children.type.key ? children.type.key : 1)

  const [visible, setVisible] = useState<boolean>(false);
  return (
    <div className="relative">
      <Head>
        <title>Administración</title>
        <meta name="Administración" content="Infraestructura Complementaria" />
        <link rel="icon" href="/img/logoSolo.png" />
      </Head>
      {
        /*
      <div className="absolute w-screen h-screen">
        <Image src="/templates/minimal3.jpg" alt="Logo" layout="fill" objectFit="contain" />
      </div>
         */
      }
      <div className="flex flex-row max-h-screen min-w-full min-h-screen">
        {/**Primera Columna
          * Aplicacion
          */}

        <div className="flex flex-col flex-none hidden w-auto max-h-screen min-h-full overflow-y-auto border-r-2 lg:block dark:bg-dark-option-general">

          {/**Logo de la Aplicacion*/}
          {/**Secciones de la Aplicacion*/}

          <SidebarMenu
            option={option}
            setOption={setOption}
            elementsMenu={ElementsMenu}
          />

        </div>
        <div className="absolute lg:hidden left-6 top-6">
          <button className="flex items-center justify-center rounded-full hover:bg-gray-50 hover:bg-opacity-30 dark:hover:bg-button-option w-9 h-9 focus:outline-none " onClick={() => setVisible(true)}>
            <MenuIcon className="w-6 h-6 text-white dark:text-black" />
          </button>
        </div>
        <div className="lg:hidden">
          <HeaderMenu
            props={{
              visible: visible,
              setVisible: setVisible
            }}
          >
            <SidebarMenu
              option={option}
              setOption={setOption}
              elementsMenu={ElementsMenu}
              onHide={setVisible}
            />

          </HeaderMenu>
        </div>
        <div className="flex flex-col flex-grow min-h-full overflow-y-auto bg-white dark:bg-dark-option-general">
          {/**Herramienta General de la Opcion y Cabezera General*/}
          <div className="flex flex-row items-center flex-none w-full h-16 lg:h-20 bg-menu-light dark:bg-menu-dark lg:dark:bg-dark-option-general lg:bg-white">
            {/**Herramienta General*/}
            <IconAdmin />
            {/**Cabezera General*/}
            <HeaderAdmin />
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

export default MainMenu;
