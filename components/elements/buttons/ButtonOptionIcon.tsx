import { Popover, Transition } from '@headlessui/react'
import { Fragment } from 'react'
import {DotsHorizontalIcon} from '@heroicons/react/solid'

const options = [
  {
    name: 'Open',
    href: '##',
  },
  {
    name: 'Download',
    href: '##',
  },
  {
    name: 'Rename',
    href: '##',
  },
  {
    name: 'Move',
    href: '##',
  },
  {
    name: 'Copy',
    href: '##',
  },
  {
    name: 'Remove',
    href: '##',
  },
]

const ButtonOptionIcon = () => {
  return (
    <Popover className="absolute right-0 invisible h-6 group-hover:visible">
      {({ open }) => (
        <>
          <Popover.Button
            className={`
              ${open ? '' : 'text-opacity-90'}
              text-black group bg-orange-700 p-0.5 rounded-md inline-flex items-center text-base font-medium hover:text-opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-opacity-75 bg-gray-300 rounded-xl opacity-50 hover:opacity-100`}
          >
            <DotsHorizontalIcon className="w-5 h-5 mx-auto my-auto text-gray-500 rounded-xl" />
          </Popover.Button>
          <Transition
            as={Fragment}
            enter="transition ease-out duration-200"
            enterFrom="opacity-0 translate-y-1"
            enterTo="opacity-100 translate-y-0"
            leave="transition ease-in duration-150"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 translate-y-1"
          >
            <Popover.Panel className="absolute z-10 px-2 shadow-2xl w-44 transform ">
              <div className="w-full overflow-hidden shadow-lg rounded-md ring-1 ring-black ring-opacity-5">
                <div className="flex flex-col w-full h-full bg-white ">
                  {options.map((item) => (
                    <button
                      key={item.name}
                      className="w-full pt-0.5 pb-1 pl-3 text-sm text-left hover:bg-gray-100"
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>
            </Popover.Panel>
          </Transition>
        </>
      )}
    </Popover>
  )
}

export default ButtonOptionIcon;
/*
   const ButtonOptionIcon = () => {
     return (
       <Popover>
         <button className="absolute invisible w-6 h-6 bg-gray-200 rounded-xl group-hover:visible right-4 hover:border-gray-600">
           <DotsHorizontalIcon className="w-6 mx-auto my-auto text-gray-500 " />
         </button>
       </Popover>
     )
   }
   export default ButtonOptionIcon;
 */
