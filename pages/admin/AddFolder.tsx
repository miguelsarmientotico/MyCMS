import React, {useState, Fragment} from 'react';
import Image from 'next/image';
import { Listbox, Transition } from '@headlessui/react'
import { CheckIcon, SelectorIcon } from '@heroicons/react/solid'
// layout for page
import adminLayout from '../../layouts/adminLayout';

interface Folder{
  name: string;
  level_id: string;
  documentType: string;
  parent_id: string;
  IconUrl: string;
};
interface Tipos{
  name: string;
};
const people:Tipos[] = [
  { name: 'Wade Cooper' },
  { name: 'Arlene Mccoy' },
  { name: 'Devon Webb' },
  { name: 'Tom Cook' },
  { name: 'Tanya Fox' },
  { name: 'Hellen Schmidt' },
]

function AddFolder() {
  const [selected, setSelected] = useState<Tipos>(people[0]);

  return (
    <>
      <div className="container flex flex-col p-4 space-y-4">
        <p className="w-full px-8 py-4 text-2xl font-semibold text-indigo-600 uppercase bg-white rounded-xl">
          añadir nivel
        </p>
        <div className="flex flex-col w-full px-8 py-4 bg-white rounded-xl space-y-4">
          <div className="flex items-center w-full ">
            <div className="w-2/6">
              <p className="w-full">Nombre</p>
            </div>
            <div className="w-4/6">
              <input className="w-4/6 px-4 py-2 placeholder-gray-400 border-2 border-gray-500 rounded-md" type="text" placeholder="" />
            </div>
          </div>
          <div className="flex items-center w-full bg-white rounded-xl">
            <div className="self-start w-2/6">
              <p className="w-full h-8">Descripción</p>
            </div>
            <div className="w-4/6">
              <textarea className="self-start w-4/6 h-40 px-4 py-2 placeholder-gray-400 border-2 border-gray-500 rounded-md" placeholder="" />
            </div>
          </div>
          <div className="flex items-center w-full bg-white rounded-xl">
            <div className="self-start w-2/6">
              <p className="w-full h-8">Tipo</p>
            </div>
            <div className="w-4/6">
              <div className="w-4/6">
                <Listbox value={selected} onChange={setSelected}>
                  <div className="relative mt-1">
                    <Listbox.Button className="relative w-full py-2 pl-3 pr-10 text-left bg-white rounded-lg shadow-md cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-opacity-75 focus-visible:ring-white focus-visible:ring-offset-orange-300 focus-visible:ring-offset-2 focus-visible:border-indigo-500 sm:text-sm">
                      <span className="block truncate">{selected.name}</span>
                      <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                        <SelectorIcon
                          className="w-5 h-5 text-gray-400"
                          aria-hidden="true"
                        />
                      </span>
                    </Listbox.Button>
                    <Transition
                      as={Fragment}
                      leave="transition ease-in duration-100"
                      leaveFrom="opacity-100"
                      leaveTo="opacity-0"
                    >
                      <Listbox.Options className="absolute w-full py-1 mt-1 overflow-auto text-base bg-white shadow-lg rounded-md max-h-60 ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
                        {people.map((person, personIdx) => (
                          <Listbox.Option
                            key={personIdx}
                            className={({ active }) =>
                              `${active ? 'text-amber-900 bg-amber-100' : 'text-gray-900'}
                            cursor-default select-none relative py-2 pl-10 pr-4`
                            }
                            value={person}
                          >
                            {({ selected, active }) => (
                              <>
                                <span
                                  className={`${
                                    selected ? 'font-medium' : 'font-normal'
                                  } block truncate`}
                                >
                                  {person.name}
                                </span>
                                {selected ? (
                                  <span
                                    className={`${
                                      active ? 'text-amber-600' : 'text-amber-600'
                                    }
                                    absolute inset-y-0 left-0 flex items-center pl-3`}
                                  >
                                    <CheckIcon className="w-5 h-5" aria-hidden="true" />
                                  </span>
                                ) : null}
                              </>
                            )}
                          </Listbox.Option>
                        ))}
                      </Listbox.Options>
                    </Transition>
                  </div>
                </Listbox>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

AddFolder.layout = adminLayout;

export default AddFolder;
