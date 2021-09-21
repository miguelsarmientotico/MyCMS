import {
  ClockIcon,
  TrashIcon,
} from '@heroicons/react/outline';
import { 
  ChevronRightIcon,
  CloudIcon,
} from '@heroicons/react/solid';

import MainMenu from './mainMenu';

interface LayoutProps{
  children: React.ReactNode
}

const sectionMenu:React.FunctionComponent<LayoutProps> = ({children}) => {
  return (
    <>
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
      {children}
    </>
  );
}

export default sectionMenu;
