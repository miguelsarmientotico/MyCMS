import { toStringBegindDateExamLocal, toStringEndDateExamLocal } from 'api/FetchData/evaluations/UtilDate';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Button } from 'primereact/button';
import React from 'react'
import { Interface } from 'readline';
import { Url, UrlObject } from 'url';

interface PropsCustomButton {
    onClick: any;
    label?:string;
}
interface PropsCustomLinkButton {
    href: UrlObject;
    label: string;
    target_blank?: boolean;
}


export const CustomButtonShow = ({ onClick, label="Mostrar" }: PropsCustomButton) => {
    return (
        <span className="custom-button">
            <button className="text-indigo-600 hover:text-indigo-900" onClick={onClick}>
                {label}
            </button>

        </span>)
}
interface PropsCustomLinkBlank {
    href: UrlObject;
    label: string;
}
export const CustomButtonShowLinkBlank = ({ href, label }: PropsCustomLinkBlank) => {
    return (
        <Link
            href={href}
        >
            <a className="text-indigo-600 " target="_blank">
                <button className='hover:text-indigo-900 hover:underline' >
                    {label}
                </button>
            </a>
        </Link>
    )
}
export const CustomButtonShowLink = ({ href, label, target_blank }: PropsCustomLinkButton) => {
    return (
        <Link
            href={href}
        >
            {target_blank ? <a className="text-indigo-600 " target="_blank">
                <button className='hover:text-indigo-900 hover:underline' >
                    {label} <i className='pi pi-external-link hover:shadow-md' style={{ fontSize: "14px" }} />
                </button>
            </a> :
                <a className="text-indigo-600 ">
                    <button className='hover:text-indigo-900 hover:underline' >
                        {label}
                    </button>
                </a>}
        </Link>
    )
}


interface PropsCustomButtonDelete {
    onClick: any;
    onlyIcon?: boolean;
}
export const CustomButtonDelete = ({ onClick, onlyIcon = false }: PropsCustomButtonDelete) => {
    return (
        <span className="custom-button">
            <button className="text-red-600 hover:text-red-800" onClick={onClick}>
                {onlyIcon ? <i className='pi pi-trash'></i> : "Eliminar"}
            </button>
        </span>
    )
}
export const CustomButtonEdit = ({ onClick, onlyIcon = false }: PropsCustomButtonDelete) => {
    return (
        <span className="custom-button">
            <button className="text-indigo-600 hover:text-indigo-900" onClick={onClick}>
                {onlyIcon ? <i className='pi pi-pencil text-yellow-500 hover:text-yellow-600'></i> : "Editar"}
            </button>

        </span>)
}
export const CustomButtonCreate = ({ onClick, onlyIcon = false }: PropsCustomButtonDelete) => {
    return (
        <span className="custom-button">
            <button className="text-indigo-600 hover:text-indigo-900" onClick={onClick}>
                {onlyIcon ? <i className='pi pi-plus-circle text-green-500 hover:text-green-600'></i> : "Crear"}
            </button>

        </span>)
}

export const CustomButtonUpload = ({ onClick, onlyIcon = false }: PropsCustomButtonDelete) => {
    return (
        <span className="custom-button">
            
            <button className="text-indigo-600 hover:text-indigo-900" onClick={onClick}>
                {onlyIcon ? <i className='pi pi-cloud-upload '></i> : "Subir"}
            </button>

        </span>)
}
