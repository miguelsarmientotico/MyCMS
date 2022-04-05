import { toStringBegindDateExamLocal, toStringEndDateExamLocal } from 'api/FetchData/evaluations/UtilDate';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Button } from 'primereact/button';
import React from 'react'
import { UrlObject } from 'url';
interface PropsButtonCreate {
    onClick: any;
    label?: string;
}
interface PropsCustomButtonCreateLink {
    href: UrlObject;
    label?: string;
}
export const CustomButtonCreateLink = ({ href, label}: PropsCustomButtonCreateLink) => {
    const labelText = () => {
        return label ? label : "CREAR";
    }
    return (
        <Link
            href={href}
        >
                <a className="text-indigo-600 ">
                <Button icon="pi pi-plus" label={labelText()} className="p-button-outlined p-button-success p-button-sm"  />
                </a>
        </Link>
    )
}
export const CustomButtonCreate = ({ onClick, label }: PropsButtonCreate) => {

    const labelText = () => {
        return label ? label : "CREAR";
    }
    return (
        <>
            <Button icon="pi pi-plus" label={labelText()} className="p-button-outlined p-button-success p-button-sm " onClick={onClick} />
        </>)
}

interface PropsButtonDelete {
    onClick: any;
    disabled: boolean
}
export const CustomButtonDeleteToolbar = ({ onClick, disabled }: PropsButtonDelete) => {

    return (
        <Button icon="pi pi-trash" label='ELIMINAR' className='p-button-outlined p-button-danger p-button-sm' onClick={onClick} disabled={disabled}></Button>)
}



export const CustomButtonBack = () => {
    const router = useRouter();
    return (
        <button className='bg-blue-700 p-1 rounded-md' onClick={router.back}>
            <i className='pi pi-chevron-left text-white' /><span className='text-white'>Atras</span>
        </button>)
}


