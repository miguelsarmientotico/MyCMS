
import { PlusIcon } from '@heroicons/react/outline';
import { HeaderHr } from 'components/elements/breadcrumb/Breadcrumb';
import { useRouter } from 'next/router'
import React from 'react'
import { Tooltip } from 'primereact/tooltip';

interface PropsInteractivo {
    title: string;
    onClick: any
}
const InteractivoTitle = ({ title, onClick }: PropsInteractivo) => {
    return (<div>
        <div className='text-3xl dark:text-white text-black font-bold mb-3'>
            <div>
                <span className='text-xl font-extrabold font-nunito dark:text-white'>{title}</span>
                <i className='custom-tooltip-btn pi pi-info-circle ml-2' style={{ fontSize: "1.2rem" }}></i>
                <button onClick={onClick} className="flex items-center float float-right justify-center px-3 bg-blue-700 rounded-lg h-9 space-x-1">
                    <PlusIcon className="w-4 h-4 text-white" />
                    <p className="text-sm font-medium text-white">
                        Nuevo Folder
                    </p>
                </button>
            </div>

            <Tooltip target=".custom-tooltip-btn" className='infoInteractivo'>
                <div className='font-semibold'>
                    <p className='text-folder-document'><i className='pi pi-stop bg-folder-document mr-2' style={{ "fontSize": "1rem" }} />Carpeta Contenedora de Documentos</p>
                    <p className='text-folder-video'><i className='pi pi-stop bg-folder-video mr-2' style={{ "fontSize": "1rem" }} />Carpeta Contenedora de Videos</p>
                    <p className='text-folder-equipo'><i className='pi pi-stop bg-folder-equipo mr-2' style={{ "fontSize": "1rem" }} />Equipos Interactivos</p>
                    <p className='text-folder-planta'><i className='pi pi-stop bg-folder-planta mr-2' style={{ "fontSize": "1rem" }} />Plantas Virtuales</p>
                    <p className='text-folder-pids'><i className='pi pi-stop bg-folder-pids mr-2' style={{ "fontSize": "1rem" }} />Planos Interactivos PID's</p>
                    <p className='text-folder-pfd'><i className='pi pi-stop bg-folder-pfd mr-2' style={{ "fontSize": "1rem" }} />Planos Interactivos PFD's</p>
                </div>
            </Tooltip>
        </div>

        <HeaderHr />
    </div>
    )
}

export default InteractivoTitle;
