
import { PlusIcon } from '@heroicons/react/outline';
import { HeaderHr } from 'components/elements/breadcrumb/Breadcrumb';
import React from 'react'
interface PropsImagenesTitle {
    title: string;
    onClick: ()=>void
}
const ImagenesTitle = ({ title, onClick }: PropsImagenesTitle) => {
    return (
        <div>
            <div className='mb-3'>
                <div className="flex flex-row justify-between w-full ">
                    <p className="text-xl font-extrabold font-nunito dark:text-white">
                        {title}
                    </p>
                    <div className="flex flex-row items-center flex-none invisible h-8 px-2 lg:visible space-x-6">
                        {
                            <button className="flex items-center justify-center px-3 bg-gray-700 rounded-lg h-9 space-x-2" onClick={onClick} >
                                <PlusIcon className="w-4 h-4 text-white" />
                                <p className="text-sm font-medium text-white">
                                    Nueva Imagen
                                </p>
                            </button>
                        }
                    </div>
                </div>
            </div>
            <HeaderHr />
        </div>
    )
}

export default ImagenesTitle;
