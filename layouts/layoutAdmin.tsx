import Link from 'next/link';
import Head from 'next/head';
import Image from 'next/image';
import { Fragment } from 'react';
import { Popover, Transition } from '@headlessui/react';
import {
  BookmarkAltIcon,
  CalendarIcon,
  ChartBarIcon,
  CursorClickIcon,
  MenuIcon,
  PhoneIcon,
  PlayIcon,
  RefreshIcon,
  ShieldCheckIcon,
  SupportIcon,
  XIcon,
  UserCircleIcon,
  SearchIcon,
  PlusCircleIcon,
  ArrowCircleUpIcon,
  ClockIcon,
  TrashIcon,
} from '@heroicons/react/outline';
import { 
  FolderIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CloudIcon,
  DotsVerticalIcon,
  ViewGridIcon,
  ViewListIcon,
  BellIcon,
  HeartIcon,
} from '@heroicons/react/solid';

const options = [
  {
    name: 'Niveles',
    description: 'Get a better understanding of where your traffic is coming from.',
    route: "#",
    href: '#',
    icon: null,
  },
  {
    name: 'Añadir Nivel',
    description: 'Get a better understanding of where your traffic is coming from.',
    route: "/admin/AddNivel",
    href: '#',
    icon: ChartBarIcon,
  },
  {
    name: 'Ver Niveles',
    description: 'Get a better understanding of where your traffic is coming from.',
    route: "/",
    href: '#',
    icon: ChartBarIcon,
  },
  {
    name: 'Documentos',
    description: 'Get a better understanding of where your traffic is coming from.',
    route: "/",
    href: '#',
    icon: null,
  },
  {
    name: 'Subir Bloque',
    description: 'Get a better understanding of where your traffic is coming from.',
    route: "/",
    href: '#',
    icon: ChartBarIcon,
  },
  {
    name: 'Subir individual',
    description: 'Get a better understanding of where your traffic is coming from.',
    route: "/",
    href: '#',
    icon: ChartBarIcon,
  },
  {
    name: 'Interactivos',
    description: 'Get a better understanding of where your traffic is coming from.',
    route: "/",
    href: '#',
    icon: null,
  },
  {
    name: 'Ver Interactivos',
    description: 'Get a better understanding of where your traffic is coming from.',
    route: "/",
    href: '#',
    icon: ChartBarIcon,
  },
  {
    name: 'Añadir nuevo',
    description: 'Get a better understanding of where your traffic is coming from.',
    route: "/",
    href: '#',
    icon: ChartBarIcon,
  },
  {
    name: 'Añadir Bloque',
    description: 'Get a better understanding of where your traffic is coming from.',
    route: "/",
    href: '#',
    icon: ChartBarIcon,
  },
  {
    name: 'Videos',
    description: 'Get a better understanding of where your traffic is coming from.',
    route: "/",
    href: '#',
    icon: null,
  },
  {
    name: 'Ver Videos',
    description: 'Get a better understanding of where your traffic is coming from.',
    route: "/",
    href: '#',
    icon: ChartBarIcon,
  },
  {
    name: 'Añadir nuevo',
    description: 'Speak directly to your customers in a more meaningful way.',
    route: "/",
    href: '#',
    icon: CursorClickIcon,
  },
  {
    name: 'Añadir bloque',
    description: 'Speak directly to your customers in a more meaningful way.',
    route: "/",
    href: '#',
    icon: CursorClickIcon,
  },
  {
    name: 'Paseos Virtuales',
    description: 'Speak directly to your customers in a more meaningful way.',
    route: "/",
    href: '#',
    icon: null,
  },
  {
    name: 'Ver Paseos Virtuales',
    description: 'Speak directly to your customers in a more meaningful way.',
    route: "/",
    href: '#',
    icon: CursorClickIcon,
  },
  {
    name: 'Añadir nuevo',
    description: 'Speak directly to your customers in a more meaningful way.',
    route: "/",
    href: '#',
    icon: CursorClickIcon,
  },
  {
    name: 'Añadir bloque',
    description: 'Speak directly to your customers in a more meaningful way.',
    route: "/",
    href: '#',
    icon: CursorClickIcon,
  },
  {
    name: 'Evaluaciones',
    description: 'Speak directly to your customers in a more meaningful way.',
    route: "/",
    href: '#',
    icon: null,
  },
  {
    name: 'Preguntas',
    description: 'Speak directly to your customers in a more meaningful way.',
    route: "/admin/Preguntas",
    href: '#',
    icon: CursorClickIcon,
  },
  { name: 'Examenes', 
    description: "Your customers' data will be safe and secure.", 
    route: "/admin/Examenes",
    href: '#', 
    icon: ShieldCheckIcon },
  {
    name: 'Resultados',
    description: "Connect with third-party tools that you're already using.",
    route: "/",
    href: '#',
    icon: ViewGridIcon,
  },
  {
    name: 'Capsulas',
    description: 'Build strategic funnels that will drive your customers to convert',
    route: "/",
    href: '#',
    icon: RefreshIcon,
  },
  {
    name: 'Usuarios',
    description: 'Procesos de Evaluacion',
    route: "/",
    href: '#',
    icon: RefreshIcon,
  },
]
const solutions = [
  {
    name: 'Mi Perfil',
    description: 'Get a better understanding of where your traffic is coming from.',
    href: '#',
    icon: ChartBarIcon,
  },
  {
    name: 'Historial',
    description: 'Get a better understanding of where your traffic is coming from.',
    href: '#',
    icon: ChartBarIcon,
  },
  {
    name: 'Configuracion',
    description: 'Speak directly to your customers in a more meaningful way.',
    href: '#',
    icon: CursorClickIcon,
  },
  { name: 'Seguridad', description: "Your customers' data will be safe and secure.", href: '#', icon: ShieldCheckIcon },
  {
    name: 'Integracion',
    description: "Connect with third-party tools that you're already using.",
    href: '#',
    icon: ViewGridIcon,
  },
  {
    name: 'Automatizacion',
    description: 'Build strategic funnels that will drive your customers to convert',
    href: '#',
    icon: RefreshIcon,
  },
]
const callsToAction = [
  { name: 'Watch Demo', href: '#', icon: PlayIcon },
  { name: 'Contact Sales', href: '#', icon: PhoneIcon },
]
const resources = [
  {
    name: 'Help Center',
    description: 'Get all of your questions answered in our forums or contact support.',
    href: '#',
    icon: SupportIcon,
  },
  {
    name: 'Guides',
    description: 'Learn how to maximize our platform to get the most out of it.',
    href: '#',
    icon: BookmarkAltIcon,
  },
  {
    name: 'Events',
    description: 'See what meet-ups and other events we might be planning near you.',
    href: '#',
    icon: CalendarIcon,
  },
  { name: 'Security', description: 'Understand how we take your privacy seriously.', href: '#', icon: ShieldCheckIcon },
]
const recentPosts = [
  { id: 1, name: 'Boost your conversion rate', href: '#' },
  { id: 2, name: 'How to use search engine optimization to drive traffic to your site', href: '#' },
  { id: 3, name: 'Improve your customer experience', href: '#' },
]

interface LayoutProps{
  children: React.ReactNode
}

const Layout:React.FunctionComponent<LayoutProps> = ({children}) => {
return (
  <>
    <Head>
      <title>Admin</title>
      <meta name="description" content="Admin" />
      <link rel="icon" href="/favicon.ico" />
    </Head>
    <main className="relative ">
      <div className="absolute w-full h-screen opacity-100">
        <Image src="/MegaFonts.png" alt="fondo" layout="fill" objectFit="cover" />
      </div>
      {/**Ventana Entera*/}
      <div className="flex flex-row max-h-screen min-w-full min-h-screen bg-blue-300 opacity-80">
        {/**Primera Columna
          * Aplicacion
        */}
        <div className="flex flex-col flex-none w-16 min-h-full bg-gray-800">
          {/**Logo de la Aplicacion*/}
          <div className="relative flex-none w-full bg-gray-500 h-14">
            <Image src="/favicon.ico" alt="icon" layout="fill" objectFit="cover" />
          </div>
          {/**Secciones de la Aplicacion*/}
          <nav className="flex-grow w-full px-2 py-1 space-y-2">
            <button className="flex items-center justify-center w-full h-12 bg-black border-2 border-black rounded-md">
              <FolderIcon className="w-full text-gray-500" />
            </button>
            <button className="flex items-center justify-center w-full h-12 bg-black border-2 border-black rounded-md">
              <FolderIcon className="w-full text-gray-500" />
            </button>
          </nav>
          {/**Estado de la Aplicacion*/}
          <div className="flex-none w-full h-16 bg-gray-400">
          </div>
        </div>
        {/**Segunda Columna
          * Seccion
        */}
        <div className="flex flex-col flex-none w-64 min-h-full bg-gray-200">
          {/**Nombre de la Seccion*/}
          <div className="flex items-center flex-none w-full h-16 pl-3 placeholder-gray-400 bg-gray-500 bg-red-200">
            <span className="text-lg antialiased font-semibold tracking-wider bg-blue-200 font-nunito">
              My Files
            </span>
          </div>
          {/**Opciones de la Seccion*/}
          <div className="flex-grow w-full px-2 text-xs uppercase space-y-1">
            <div>
              <span className="flex items-center w-full h-8 bg-indigo-300 text-nunito">
                File Manager
              </span>
              <nav className="w-full space-y-1">
                <button className="flex flex-row items-center w-full h-8 px-2 bg-green-300 rounded text-nunito space-x-1">
                  <ChevronRightIcon className="h-4" />
                  <CloudIcon className="h-6 " />
                  <span>
                    Cloud Drive
                  </span>
                </button>
                <button className="flex flex-row items-center w-full h-8 px-2 bg-green-300 rounded text-nunito space-x-1">
                  <ChevronRightIcon className="invisible h-4" />
                  <ClockIcon className="h-6 " />
                  <span>
                    Recents
                  </span>
                </button>
                <button className="flex flex-row items-center w-full h-8 px-2 bg-green-300 rounded text-nunito space-x-1">
                  <ChevronRightIcon className="invisible h-4" />
                  <TrashIcon className="h-6 " />
                  <span>
                    Trash 
                  </span>
                </button>
              </nav>
            </div>
            <div>
              <span className="flex items-center w-full h-8 bg-indigo-300 text-nunito">
                File Manager
              </span>
              <nav className="w-full space-y-1">
                <button className="flex flex-row items-center w-full h-8 px-2 bg-green-300 rounded text-nunito space-x-1">
                  <ChevronRightIcon className="h-4" />
                  <CloudIcon className="h-6 " />
                  <span>
                    Cloud Drive
                  </span>
                </button>
                <button className="flex flex-row items-center w-full h-8 px-2 bg-green-300 rounded text-nunito space-x-1">
                  <ChevronRightIcon className="h-4" />
                  <CloudIcon className="h-6 " />
                  <span>
                    Cloud Drive
                  </span>
                </button>
                <button className="flex flex-row items-center w-full h-8 px-2 bg-green-300 rounded text-nunito space-x-1">
                  <ChevronRightIcon className="h-4" />
                  <CloudIcon className="h-6 " />
                  <span>
                    Cloud Drive
                  </span>
                </button>
              </nav>
            </div>
          </div>
          {/**Estado de la Seccion*/}
          <div className="flex-none w-full h-20 bg-gray-400">
          </div>
        </div>
        {/**Tercera Columna
          * Opcion
        */}
        <div className="flex flex-col flex-grow min-h-full bg-white">
          {/**Herramienta General de la Opcion y Cabezera General*/}
          <div className="flex flex-row items-end flex-none w-full h-12 bg-gray-500">
            {/**Herramienta General*/}
            <div className="flex justify-center flex-grow">
              {/**Search*/}
              <div className="flex items-center w-2/6 h-8 bg-gray-200 rounded-3xl">
                <SearchIcon className="h-5 px-4 text-gray-400" />
                <input
                  className="flex-grow h-full text-xs bg-gray-200 rounded-l-none rounded-r-3xl focus:outline-none"
                  type="text"
                  placeholder="Search"
                />
              </div>
            </div> {/**Cabezera General*/}
            <div className="flex flex-row flex-none h-8 pr-4 space-x-5">
              <button className="flex items-center justify-center w-8 h-8 bg-red-300 bg-opacity-30">
                <BellIcon className="w-6 h-6 " />
              </button>
              <button className="flex items-center justify-center w-8 h-8 bg-red-300 bg-opacity-30">
                <DotsVerticalIcon className="w-6 h-6 " />
              </button>
              <button className="flex items-center justify-center w-8 h-8 bg-red-300 bg-opacity-30">
                <DotsVerticalIcon className="w-5 h-5 " />
              </button>
            </div>
          </div>
          {/**Herramientas de la opcion*/}
          <div className="flex flex-row items-center justify-between flex-none w-full h-12 bg-gray-200">
            <span className="text-xs pl-7">
              Cloud Drive
            </span>
            <div className="flex">
              <div className="flex flex-row items-center flex-none h-8 px-2 space-x-6">
                  <button className="flex items-center justify-center h-8 bg-red-300 bg-opacity-30 space-x-1">
                    <PlusCircleIcon className="w-6 h-6 text-green-600" />
                    <p className="text-sm">
                      New Folder
                    </p>
                  </button>
                  <button className="flex items-center justify-center h-8 bg-red-300 bg-opacity-30 space-x-1">
                    <ArrowCircleUpIcon className="w-6 h-6 text-blue-500" />
                    <p className="text-sm">
                      Upload...
                    </p>
                    <ChevronDownIcon className="w-4 h-4 text-green-600" />
                  </button>
                </div>
                <div className="flex flex-row items-center flex-none h-8 px-4 space-x-3">
                  <button className="flex items-center justify-center w-6 h-6 bg-red-300 bg-opacity-30">
                    <ViewListIcon className="w-6 h-6 " />
                  </button>
                  <button className="flex items-center justify-center w-6 h-6 bg-red-300 bg-opacity-30">
                    <ViewGridIcon className="w-6 h-6 " />
                  </button>
                </div>
              </div>
            </div>
            {/**Estado de la Aplicacion*/}
            <div className="flex-grow w-full overflow-y-auto bg-white">
              {/**Aplicacion Vacia*/}
              <div className="flex items-center justify-center hidden w-full h-full ">
                <div className="flex flex-col items-center justify-center w-56 h-56 text-gray-200 space-y-4 rounded-xl">
                  <CloudIcon className="w-28 h-28" />
                  <p className="text-lg">Empty Cloud Drive</p>
                </div>
              </div>
              {/**thumbnail view*/}
              <div className="flex flex-row flex-wrap hidden">
                <button className="w-48 h-48 ml-6 bg-gray-200 mt-7 rounded-xl">
                </button>
                <button className="w-48 h-48 ml-6 bg-gray-200 mt-7 rounded-xl">
                </button>
                <button className="w-48 h-48 ml-6 bg-gray-200 mt-7 rounded-xl">
                </button>
                <button className="w-48 h-48 ml-6 bg-gray-200 mt-7 rounded-xl">
                </button>
              </div>
              {/**list view*/}
              <div className="flex flex-col w-full">
                {/**header*/}
                <div className="w-full h-8 px-4 pt-3 bg-gray-400">
                  <div>
                  </div>
                  <table className="items-start h-auto max-w-full min-w-full pr-2 text-xs bg-transparent border-collapse font-nunito">
                    <thead>
                      <tr>
                        <th className="h-5 p-0 mx-0 bg-blue-200 border-b-2 w-3.5">
                        </th>
                        <th className="w-12 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                          <div className="flex flex-row items-start justify-start h-full pt-0 pl-1 bg-gray-500 space-x-0">
                            <div className="w-2 h-4 bg-blue-700">
                            </div>
                            <div className="w-3.5 bg-red-700 mt-0">
                              <HeartIcon />
                            </div>
                          </div>
                        </th>
                        <th className="p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                          <div className="flex flex-row items-start justify-start h-full pt-0 pl-1 bg-gray-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Name
                            </div>
                            <div className="w-3.5 h-4 bg-red-700">
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                          <div className="flex flex-row items-start justify-start h-full pt-0 pl-1 bg-red-500 ">
                            <div className="flex justify-between flex-grow h-4 bg-blue-700">
                              <p className="flex-grow">
                                Size
                              </p>
                              <ChevronDownIcon className="w-3" />
                            </div>
                            <div className="w-3.5 h-4 bg-red-700">
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                          <div className="flex flex-row items-start justify-start h-full pt-0 pl-1 bg-indigo-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Type
                            </div>
                            <div className="w-3.5 h-4 bg-red-700">
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                          <div className="flex flex-row items-start justify-start h-full pt-0 pl-1 bg-pink-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              date added
                            </div>
                            <div className="w-3.5 h-4 bg-red-700">
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2"> <div className="flex flex-row items-start justify-start w-full h-full pt-0 pl-1 bg-gray-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Opciones
                            </div>
                          </div>
                        </th>
                        <th className="w-5 h-5 p-0 ml-0 mr-2 bg-blue-200 border-b-2">
                        </th>
                        <th className="w-6 h-5 p-0 ml-0 mr-2 bg-gray-200 border-b-2">
                        </th>
                      </tr>
                    </thead>
                  </table>
                </div>
                {/**body list*/}
                <div className="px-4">
                  <table className="items-start h-auto max-w-full min-w-full pr-2 text-xs bg-transparent border-collapse font-nunito">
                    <tbody>
                      <tr>
                        <th className="h-9 p-0 mx-0 bg-blue-700 border-b-2 w-3.5">
                        </th>
                        <th className="w-12 h-8 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                          <div className="flex flex-row items-center justify-start h-full pt-0 pl-1 bg-gray-500 space-x-0">
                            <div className="w-2 h-4 bg-blue-700">
                            </div>
                            <div className="w-3.5 bg-red-700 mt-0">
                              <HeartIcon />
                            </div>
                          </div>
                        </th>
                        <th className="p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-gray-500 ">
                            <div className="flex items-center flex-grow h-4 text-sm bg-blue-700">
                              <ChevronDownIcon className="w-3" />
                              <p className="flex-grow pl-5">
                                Name
                              </p>
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-red-500 ">
                            <div className="flex justify-between flex-grow h-4 bg-blue-700">
                                Size
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-indigo-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Type
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-pink-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              date added
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9"> 
                          <div className="flex flex-row items-center justify-start w-full h-full px-1 bg-gray-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Opciones
                            </div>
                          </div>
                        </th>
                        <th className="w-5 p-0 ml-0 mr-2 bg-blue-200 border-b-2 h-9">
                        </th>
                        <th className="w-6 p-0 ml-0 mr-2 bg-gray-200 border-b-2 h-9">
                        </th>
                      </tr>
                      <tr>
                        <th className="h-9 p-0 mx-0 bg-blue-700 border-b-2 w-3.5">
                        </th>
                        <th className="w-12 h-8 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                          <div className="flex flex-row items-center justify-start h-full pt-0 pl-1 bg-gray-500 space-x-0">
                            <div className="w-2 h-4 bg-blue-700">
                            </div>
                            <div className="w-3.5 bg-red-700 mt-0">
                              <HeartIcon />
                            </div>
                          </div>
                        </th>
                        <th className="p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-gray-500 ">
                            <div className="flex items-center flex-grow h-4 text-sm bg-blue-700">
                              <ChevronDownIcon className="w-3" />
                              <p className="flex-grow pl-5">
                                Name
                              </p>
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-red-500 ">
                            <div className="flex justify-between flex-grow h-4 bg-blue-700">
                                Size
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-indigo-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Type
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-pink-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              date added
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9"> 
                          <div className="flex flex-row items-center justify-start w-full h-full px-1 bg-gray-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Opciones
                            </div>
                          </div>
                        </th>
                        <th className="w-5 p-0 ml-0 mr-2 bg-blue-200 border-b-2 h-9">
                        </th>
                        <th className="w-6 p-0 ml-0 mr-2 bg-gray-200 border-b-2 h-9">
                        </th>
                      </tr>
                      <tr>
                        <th className="h-9 p-0 mx-0 bg-blue-700 border-b-2 w-3.5">
                        </th>
                        <th className="w-12 h-8 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                          <div className="flex flex-row items-center justify-start h-full pt-0 pl-1 bg-gray-500 space-x-0">
                            <div className="w-2 h-4 bg-blue-700">
                            </div>
                            <div className="w-3.5 bg-red-700 mt-0">
                              <HeartIcon />
                            </div>
                          </div>
                        </th>
                        <th className="p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-gray-500 ">
                            <div className="flex items-center flex-grow h-4 text-sm bg-blue-700">
                              <ChevronDownIcon className="w-3" />
                              <p className="flex-grow pl-5">
                                Name
                              </p>
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-red-500 ">
                            <div className="flex justify-between flex-grow h-4 bg-blue-700">
                                Size
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-indigo-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Type
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-pink-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              date added
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9"> 
                          <div className="flex flex-row items-center justify-start w-full h-full px-1 bg-gray-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Opciones
                            </div>
                          </div>
                        </th>
                        <th className="w-5 p-0 ml-0 mr-2 bg-blue-200 border-b-2 h-9">
                        </th>
                        <th className="w-6 p-0 ml-0 mr-2 bg-gray-200 border-b-2 h-9">
                        </th>
                      </tr>
                      <tr>
                        <th className="h-9 p-0 mx-0 bg-blue-700 border-b-2 w-3.5">
                        </th>
                        <th className="w-12 h-8 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                          <div className="flex flex-row items-center justify-start h-full pt-0 pl-1 bg-gray-500 space-x-0">
                            <div className="w-2 h-4 bg-blue-700">
                            </div>
                            <div className="w-3.5 bg-red-700 mt-0">
                              <HeartIcon />
                            </div>
                          </div>
                        </th>
                        <th className="p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-gray-500 ">
                            <div className="flex items-center flex-grow h-4 text-sm bg-blue-700">
                              <ChevronDownIcon className="w-3" />
                              <p className="flex-grow pl-5">
                                Name
                              </p>
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-red-500 ">
                            <div className="flex justify-between flex-grow h-4 bg-blue-700">
                                Size
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-indigo-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Type
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-pink-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              date added
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9"> 
                          <div className="flex flex-row items-center justify-start w-full h-full px-1 bg-gray-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Opciones
                            </div>
                          </div>
                        </th>
                        <th className="w-5 p-0 ml-0 mr-2 bg-blue-200 border-b-2 h-9">
                        </th>
                        <th className="w-6 p-0 ml-0 mr-2 bg-gray-200 border-b-2 h-9">
                        </th>
                      </tr>
                      <tr>
                        <th className="h-9 p-0 mx-0 bg-blue-700 border-b-2 w-3.5">
                        </th>
                        <th className="w-12 h-8 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                          <div className="flex flex-row items-center justify-start h-full pt-0 pl-1 bg-gray-500 space-x-0">
                            <div className="w-2 h-4 bg-blue-700">
                            </div>
                            <div className="w-3.5 bg-red-700 mt-0">
                              <HeartIcon />
                            </div>
                          </div>
                        </th>
                        <th className="p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-gray-500 ">
                            <div className="flex items-center flex-grow h-4 text-sm bg-blue-700">
                              <ChevronDownIcon className="w-3" />
                              <p className="flex-grow pl-5">
                                Name
                              </p>
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-red-500 ">
                            <div className="flex justify-between flex-grow h-4 bg-blue-700">
                                Size
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-indigo-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Type
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-pink-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              date added
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9"> 
                          <div className="flex flex-row items-center justify-start w-full h-full px-1 bg-gray-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Opciones
                            </div>
                          </div>
                        </th>
                        <th className="w-5 p-0 ml-0 mr-2 bg-blue-200 border-b-2 h-9">
                        </th>
                        <th className="w-6 p-0 ml-0 mr-2 bg-gray-200 border-b-2 h-9">
                        </th>
                      </tr>
                      <tr>
                        <th className="h-9 p-0 mx-0 bg-blue-700 border-b-2 w-3.5">
                        </th>
                        <th className="w-12 h-8 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                          <div className="flex flex-row items-center justify-start h-full pt-0 pl-1 bg-gray-500 space-x-0">
                            <div className="w-2 h-4 bg-blue-700">
                            </div>
                            <div className="w-3.5 bg-red-700 mt-0">
                              <HeartIcon />
                            </div>
                          </div>
                        </th>
                        <th className="p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-gray-500 ">
                            <div className="flex items-center flex-grow h-4 text-sm bg-blue-700">
                              <ChevronDownIcon className="w-3" />
                              <p className="flex-grow pl-5">
                                Name
                              </p>
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-red-500 ">
                            <div className="flex justify-between flex-grow h-4 bg-blue-700">
                                Size
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-indigo-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Type
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-pink-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              date added
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9"> 
                          <div className="flex flex-row items-center justify-start w-full h-full px-1 bg-gray-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Opciones
                            </div>
                          </div>
                        </th>
                        <th className="w-5 p-0 ml-0 mr-2 bg-blue-200 border-b-2 h-9">
                        </th>
                        <th className="w-6 p-0 ml-0 mr-2 bg-gray-200 border-b-2 h-9">
                        </th>
                      </tr>
                      <tr>
                        <th className="h-9 p-0 mx-0 bg-blue-700 border-b-2 w-3.5">
                        </th>
                        <th className="w-12 h-8 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                          <div className="flex flex-row items-center justify-start h-full pt-0 pl-1 bg-gray-500 space-x-0">
                            <div className="w-2 h-4 bg-blue-700">
                            </div>
                            <div className="w-3.5 bg-red-700 mt-0">
                              <HeartIcon />
                            </div>
                          </div>
                        </th>
                        <th className="p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-gray-500 ">
                            <div className="flex items-center flex-grow h-4 text-sm bg-blue-700">
                              <ChevronDownIcon className="w-3" />
                              <p className="flex-grow pl-5">
                                Name
                              </p>
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-red-500 ">
                            <div className="flex justify-between flex-grow h-4 bg-blue-700">
                                Size
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-indigo-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Type
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-pink-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              date added
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9"> 
                          <div className="flex flex-row items-center justify-start w-full h-full px-1 bg-gray-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Opciones
                            </div>
                          </div>
                        </th>
                        <th className="w-5 p-0 ml-0 mr-2 bg-blue-200 border-b-2 h-9">
                        </th>
                        <th className="w-6 p-0 ml-0 mr-2 bg-gray-200 border-b-2 h-9">
                        </th>
                      </tr>
                      <tr>
                        <th className="h-9 p-0 mx-0 bg-blue-700 border-b-2 w-3.5">
                        </th>
                        <th className="w-12 h-8 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                          <div className="flex flex-row items-center justify-start h-full pt-0 pl-1 bg-gray-500 space-x-0">
                            <div className="w-2 h-4 bg-blue-700">
                            </div>
                            <div className="w-3.5 bg-red-700 mt-0">
                              <HeartIcon />
                            </div>
                          </div>
                        </th>
                        <th className="p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-gray-500 ">
                            <div className="flex items-center flex-grow h-4 text-sm bg-blue-700">
                              <ChevronDownIcon className="w-3" />
                              <p className="flex-grow pl-5">
                                Name
                              </p>
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-red-500 ">
                            <div className="flex justify-between flex-grow h-4 bg-blue-700">
                                Size
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-indigo-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Type
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-pink-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              date added
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9"> 
                          <div className="flex flex-row items-center justify-start w-full h-full px-1 bg-gray-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Opciones
                            </div>
                          </div>
                        </th>
                        <th className="w-5 p-0 ml-0 mr-2 bg-blue-200 border-b-2 h-9">
                        </th>
                        <th className="w-6 p-0 ml-0 mr-2 bg-gray-200 border-b-2 h-9">
                        </th>
                      </tr>
                      <tr>
                        <th className="h-9 p-0 mx-0 bg-blue-700 border-b-2 w-3.5">
                        </th>
                        <th className="w-12 h-8 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                          <div className="flex flex-row items-center justify-start h-full pt-0 pl-1 bg-gray-500 space-x-0">
                            <div className="w-2 h-4 bg-blue-700">
                            </div>
                            <div className="w-3.5 bg-red-700 mt-0">
                              <HeartIcon />
                            </div>
                          </div>
                        </th>
                        <th className="p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-gray-500 ">
                            <div className="flex items-center flex-grow h-4 text-sm bg-blue-700">
                              <ChevronDownIcon className="w-3" />
                              <p className="flex-grow pl-5">
                                Name
                              </p>
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-red-500 ">
                            <div className="flex justify-between flex-grow h-4 bg-blue-700">
                                Size
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-indigo-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Type
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-pink-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              date added
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9"> 
                          <div className="flex flex-row items-center justify-start w-full h-full px-1 bg-gray-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Opciones
                            </div>
                          </div>
                        </th>
                        <th className="w-5 p-0 ml-0 mr-2 bg-blue-200 border-b-2 h-9">
                        </th>
                        <th className="w-6 p-0 ml-0 mr-2 bg-gray-200 border-b-2 h-9">
                        </th>
                      </tr>
                      <tr>
                        <th className="h-9 p-0 mx-0 bg-blue-700 border-b-2 w-3.5">
                        </th>
                        <th className="w-12 h-8 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                          <div className="flex flex-row items-center justify-start h-full pt-0 pl-1 bg-gray-500 space-x-0">
                            <div className="w-2 h-4 bg-blue-700">
                            </div>
                            <div className="w-3.5 bg-red-700 mt-0">
                              <HeartIcon />
                            </div>
                          </div>
                        </th>
                        <th className="p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-gray-500 ">
                            <div className="flex items-center flex-grow h-4 text-sm bg-blue-700">
                              <ChevronDownIcon className="w-3" />
                              <p className="flex-grow pl-5">
                                Name
                              </p>
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-red-500 ">
                            <div className="flex justify-between flex-grow h-4 bg-blue-700">
                                Size
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-indigo-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Type
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-pink-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              date added
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9"> 
                          <div className="flex flex-row items-center justify-start w-full h-full px-1 bg-gray-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Opciones
                            </div>
                          </div>
                        </th>
                        <th className="w-5 p-0 ml-0 mr-2 bg-blue-200 border-b-2 h-9">
                        </th>
                        <th className="w-6 p-0 ml-0 mr-2 bg-gray-200 border-b-2 h-9">
                        </th>
                      </tr>
                      <tr>
                        <th className="h-9 p-0 mx-0 bg-blue-700 border-b-2 w-3.5">
                        </th>
                        <th className="w-12 h-8 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                          <div className="flex flex-row items-center justify-start h-full pt-0 pl-1 bg-gray-500 space-x-0">
                            <div className="w-2 h-4 bg-blue-700">
                            </div>
                            <div className="w-3.5 bg-red-700 mt-0">
                              <HeartIcon />
                            </div>
                          </div>
                        </th>
                        <th className="p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-gray-500 ">
                            <div className="flex items-center flex-grow h-4 text-sm bg-blue-700">
                              <ChevronDownIcon className="w-3" />
                              <p className="flex-grow pl-5">
                                Name
                              </p>
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-red-500 ">
                            <div className="flex justify-between flex-grow h-4 bg-blue-700">
                                Size
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-indigo-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Type
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-pink-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              date added
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9"> 
                          <div className="flex flex-row items-center justify-start w-full h-full px-1 bg-gray-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Opciones
                            </div>
                          </div>
                        </th>
                        <th className="w-5 p-0 ml-0 mr-2 bg-blue-200 border-b-2 h-9">
                        </th>
                        <th className="w-6 p-0 ml-0 mr-2 bg-gray-200 border-b-2 h-9">
                        </th>
                      </tr>
                      <tr>
                        <th className="h-9 p-0 mx-0 bg-blue-700 border-b-2 w-3.5">
                        </th>
                        <th className="w-12 h-8 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                          <div className="flex flex-row items-center justify-start h-full pt-0 pl-1 bg-gray-500 space-x-0">
                            <div className="w-2 h-4 bg-blue-700">
                            </div>
                            <div className="w-3.5 bg-red-700 mt-0">
                              <HeartIcon />
                            </div>
                          </div>
                        </th>
                        <th className="p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-gray-500 ">
                            <div className="flex items-center flex-grow h-4 text-sm bg-blue-700">
                              <ChevronDownIcon className="w-3" />
                              <p className="flex-grow pl-5">
                                Name
                              </p>
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-red-500 ">
                            <div className="flex justify-between flex-grow h-4 bg-blue-700">
                                Size
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-indigo-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Type
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-pink-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              date added
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9"> 
                          <div className="flex flex-row items-center justify-start w-full h-full px-1 bg-gray-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Opciones
                            </div>
                          </div>
                        </th>
                        <th className="w-5 p-0 ml-0 mr-2 bg-blue-200 border-b-2 h-9">
                        </th>
                        <th className="w-6 p-0 ml-0 mr-2 bg-gray-200 border-b-2 h-9">
                        </th>
                      </tr>
                      <tr>
                        <th className="h-9 p-0 mx-0 bg-blue-700 border-b-2 w-3.5">
                        </th>
                        <th className="w-12 h-8 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                          <div className="flex flex-row items-center justify-start h-full pt-0 pl-1 bg-gray-500 space-x-0">
                            <div className="w-2 h-4 bg-blue-700">
                            </div>
                            <div className="w-3.5 bg-red-700 mt-0">
                              <HeartIcon />
                            </div>
                          </div>
                        </th>
                        <th className="p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-gray-500 ">
                            <div className="flex items-center flex-grow h-4 text-sm bg-blue-700">
                              <ChevronDownIcon className="w-3" />
                              <p className="flex-grow pl-5">
                                Name
                              </p>
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-red-500 ">
                            <div className="flex justify-between flex-grow h-4 bg-blue-700">
                                Size
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-indigo-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Type
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-pink-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              date added
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9"> 
                          <div className="flex flex-row items-center justify-start w-full h-full px-1 bg-gray-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Opciones
                            </div>
                          </div>
                        </th>
                        <th className="w-5 p-0 ml-0 mr-2 bg-blue-200 border-b-2 h-9">
                        </th>
                        <th className="w-6 p-0 ml-0 mr-2 bg-gray-200 border-b-2 h-9">
                        </th>
                      </tr>
                      <tr>
                        <th className="h-9 p-0 mx-0 bg-blue-700 border-b-2 w-3.5">
                        </th>
                        <th className="w-12 h-8 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2">
                          <div className="flex flex-row items-center justify-start h-full pt-0 pl-1 bg-gray-500 space-x-0">
                            <div className="w-2 h-4 bg-blue-700">
                            </div>
                            <div className="w-3.5 bg-red-700 mt-0">
                              <HeartIcon />
                            </div>
                          </div>
                        </th>
                        <th className="p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-gray-500 ">
                            <div className="flex items-center flex-grow h-4 text-sm bg-blue-700">
                              <ChevronDownIcon className="w-3" />
                              <p className="flex-grow pl-5">
                                Name
                              </p>
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-red-500 ">
                            <div className="flex justify-between flex-grow h-4 bg-blue-700">
                                Size
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-indigo-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Type
                            </div>
                          </div>
                        </th>
                        <th className="w-32 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9">
                          <div className="flex flex-row items-center justify-start h-full px-1 bg-pink-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              date added
                            </div>
                          </div>
                        </th>
                        <th className="w-24 p-0 text-xs font-normal text-left text-black bg-green-300 border-b-2 h-9"> 
                          <div className="flex flex-row items-center justify-start w-full h-full px-1 bg-gray-500 ">
                            <div className="flex-grow h-4 bg-blue-700">
                              Opciones
                            </div>
                          </div>
                        </th>
                        <th className="w-5 p-0 ml-0 mr-2 bg-blue-200 border-b-2 h-9">
                        </th>
                        <th className="w-6 p-0 ml-0 mr-2 bg-gray-200 border-b-2 h-9">
                        </th>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
        </div>
      </div>
    </main>
  </>
)
}


export default Layout;
