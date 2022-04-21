import { toStringBegindDateExamLocal, toStringEndDateExamLocal } from 'api/FetchData/evaluations/UtilDate';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Button } from 'primereact/button';
import React from 'react'
import { UrlObject } from 'url';
interface PropsButtonShape {
    onClick: any;
}
export const ShapeButtonEdit = ({ onClick}: PropsButtonShape) => {
    return (
            <Button label="EDITAR" icon="pi pi-pencil" className="p-button-sm p-button-primary text-xs " onClick={onClick} />
        )
}

export const ShapeButtonDelete = ({ onClick }: PropsButtonShape) => {

    return (
        <Button label="ELIMINAR" icon="pi pi-trash" className="p-button-sm p-button-danger text-xs" onClick={onClick} />)
}





