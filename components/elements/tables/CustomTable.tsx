
import { InputText } from 'primereact/inputtext';
import React from 'react'


export const CustomTableActions = ({ children, data}: any) => {
    return <div className="justify-center text-sm align-middle space-x-2 my-1">
        {children}
    </div>
}

interface PropsTableHeader {
    title: string;
    setGlobalFilter: any
}
export const CustomTableHeader = ({setGlobalFilter, title}: PropsTableHeader) => {
    return <div className="table-header">
        <h5 className="p-mx-0 p-my-1">{title}</h5>
        <span className="p-input-icon-left">
            <i className="pi pi-search" />
            <InputText type="search" onInput={setGlobalFilter} placeholder="Buscar..." />
        </span>
    </div>
}
export const CustomTableToolbar = ({ children}: any) => {
    return  <div className="space-x-2 text-sm">
    {children}
  </div>
}