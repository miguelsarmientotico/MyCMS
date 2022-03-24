import { toStringBegindDateExamLocal, toStringEndDateExamLocal } from 'api/FetchData/evaluations/UtilDate';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Button } from 'primereact/button';
import React from 'react'
import { Interface } from 'readline';
import { Url, UrlObject } from 'url';

interface PropsCustomButton {
    onClick: any;
}
interface PropsCustomLinkButton {
    href: UrlObject;
    label: string;
    target_blank?: boolean;
}


export const CustomButtonShow = ({ onClick }: PropsCustomButton) => {
    return (
        <span className="custom-button">
            <button className="text-indigo-600 hover:text-indigo-900" onClick={onClick}>
                Mostrar
            </button>

        </span>)
}
export const CustomButtonShowLink = ({ href, label, target_blank }: PropsCustomLinkButton) => {
    return (
        <Link
            href={href}
        >
            {target_blank ? <a className="text-indigo-600 " target="_blank">
                <button className='hover:text-indigo-900 hover:underline' >
                    {label} <i className='pi pi-external-link hover:shadow-md' style={{fontSize: "14px" }} />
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



export const CustomButtonDelete = ({ onClick }: PropsCustomButton) => {
    return (
        <span className="custom-button">
            <button className="text-red-600 hover:text-red-800" onClick={onClick}>
                Eliminar
            </button>
        </span>
    )
}
export const CustomButtonEdit = ({ onClick }: PropsCustomButton) => {
    return (
        <span className="custom-button">
            <button className="text-indigo-600 hover:text-indigo-900" onClick={onClick}>
                Editar
            </button>

        </span>)
}
