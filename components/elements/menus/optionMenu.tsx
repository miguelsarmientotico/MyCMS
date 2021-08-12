import {
  SearchIcon,
  PlusCircleIcon,
  ArrowCircleUpIcon,
} from '@heroicons/react/outline';
import { 
  ChevronDownIcon,
  CloudIcon,
  DotsVerticalIcon,
  ViewGridIcon,
  ViewListIcon,
  BellIcon,
  HeartIcon,
} from '@heroicons/react/solid';

export const optionMenu = () => {
  return (
    <>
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
        <div className="flex-grow w-full overflow-y-auto bg-white pb-7">
          {/**Aplicacion Vacia*/}
          <div className="flex items-center justify-center hidden w-full h-full ">
            <div className="flex flex-col items-center justify-center w-56 h-56 text-gray-200 space-y-4 rounded-xl">
              <CloudIcon className="w-28 h-28" />
              <p className="text-lg">Empty Cloud Drive</p>
            </div>
          </div>
          {/**thumbnail view*/}
          <div className="flex flex-row flex-wrap">
            <button className="w-48 h-48 ml-6 bg-gray-200 mt-7 rounded-xl">
            </button>
            <button className="w-48 h-48 ml-6 bg-gray-200 mt-7 rounded-xl">
            </button>
            <button className="w-48 h-48 ml-6 bg-gray-200 mt-7 rounded-xl">
            </button>
          </div>
          {/**list view*/}
          <div className="flex flex-col hidden w-full">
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
                </tbody>
              </table>
            </div>
          </div>
        </div>
    {/**Opciones de Heramienta General*/}
        <div className="flex flex-row items-center justify-between flex-none w-full h-16 bg-gray-200">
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
      </div>
    </>
  );
}
