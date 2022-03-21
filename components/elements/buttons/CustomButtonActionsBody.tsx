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
}


export const CustomButtonShowLink = ({ href, label }: PropsCustomLinkButton) => {
    return (
        <Link
            href={href}
        >
            <a>
                <span className="custom-button">
                    <Button icon="pi pi-eye" className='custom-button p-button-info' tooltip={label} />
                </span>
            </a>
        </Link>
    )
}
export const CustomButtonDelete = ({ onClick }: PropsCustomButton) => {
    return (
        <span className="custom-button">
            <Button type="button" icon="pi pi-trash" className='p-button-danger' tooltip="Eliminar" onClick={onClick} />
        </span>
    )
}
export const CustomButtonEdit = ({ onClick }: PropsCustomButton) => {
    return (
        <span className="custom-button">
            <Button type="button" icon="pi pi-pencil" className='custom-button p-button-success' tooltip="Editar" onClick={onClick} /></span>)
}
