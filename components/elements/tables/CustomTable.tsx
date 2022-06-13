
import { InputText } from 'primereact/inputtext';
import React, { useRef, useState } from 'react'
import { tableCurrentPageReportTemplate, tableEmptyMessage, tablePaginatorTemplate, tableResponsiveLayout, tableRows, tableRowsPerPageOptions, tableSize } from 'types/Constantes';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';

export const CustomTableActions = ({ children, data }: any) => {
    return <div className="justify-center text-sm align-middle space-x-3 my-1">
        {children}
    </div>
}

interface PropsTableHeader {
    title: string;
    setGlobalFilter: any
}
export const CustomTableHeader = ({ setGlobalFilter, title }: PropsTableHeader) => {
    return <div className="table-header">
        <h5 className="text-gray-600">{title}</h5>
        <span className="p-input-icon-left">
            <i className="pi pi-search" />
            <InputText type="search" onInput={setGlobalFilter} className="p-inputtext-sm w-full" placeholder="Buscar..." />
        </span>
    </div>
}
export const CustomTableToolbar = ({ children }: any) => {
    return <div className="space-x-2 text-sm">
        {children}
    </div>
}

interface PropsCustomDataTable {
    titulo: string,
    children: any,
    value: any,
    selection: any[] | null,
    onSelectionChange: any,
    actions: any; // Acciones dentro de la tabla: Crear, Modificar ...
    colums: CustomDataTableColums[];
    isSelection?: boolean,
    minWithActionBody?: any;

}
export interface CustomDataTableColums {
    name: string;
    title: string;
    minWidth?: string;
    body?: any
}

export const CustomDataTable = ({ titulo, value, selection, onSelectionChange, actions, colums, isSelection = true, minWithActionBody = WithActionBody  }: PropsCustomDataTable) => {

    const dt = useRef(null);
    const [globalFilter, setGlobalFilter] = useState<null | string>();
    const header = (
        <CustomTableHeader title={titulo} setGlobalFilter={(e: any) => setGlobalFilter(e.currentTarget.value)} />
    );

    if (isSelection) {
        return <>
            <DataTable
                selectionMode="checkbox"
                ref={dt}
                value={value}
                selection={selection}
                onSelectionChange={onSelectionChange}
                dataKey="id"
                paginator
                rows={tableRows}
                rowsPerPageOptions={tableRowsPerPageOptions}
                paginatorTemplate={tablePaginatorTemplate}
                currentPageReportTemplate={tableCurrentPageReportTemplate}
                emptyMessage={tableEmptyMessage}
                globalFilter={globalFilter}
                header={header}
                responsiveLayout={tableResponsiveLayout}
                size={tableSize}
            >
                {isSelection && <Column selectionMode="multiple" headerStyle={{ width: '2rem' }}></Column>}
                {colums.map(item => {
                    if (item.body) {
                        return CustomColumnBody(item.name, item.title, item.body, item.minWidth)
                    } else {
                        return CustomColumn(item.name, item.title, item.minWidth)
                    }

                })}
                <Column header="ACCIONES" body={(rowData) => actions(rowData)} exportable={false} style={{ fontSize: FONT_SIZE_TABLE, minWidth: minWithActionBody, padding: PADDING_TABLE_CELL }}></Column>

            </DataTable>
        </>
    }
    else {
        return <>
            <DataTable
                ref={dt}
                value={value}
                dataKey="id"
                paginator
                rows={tableRows}
                rowsPerPageOptions={tableRowsPerPageOptions}
                paginatorTemplate={tablePaginatorTemplate}
                currentPageReportTemplate={tableCurrentPageReportTemplate}
                emptyMessage={tableEmptyMessage}
                globalFilter={globalFilter}
                header={header}
                responsiveLayout={tableResponsiveLayout}
                size={tableSize}
            >
                {colums.map(item => {
                    if (item.body) {
                        return CustomColumnBody(item.name, item.title, item.body, item.minWidth)
                    } else {
                        return CustomColumn(item.name, item.title, item.minWidth)
                    }

                })}
                <Column header="ACCIONES" body={(rowData) => actions(rowData)} exportable={false} style={{ fontSize: FONT_SIZE_TABLE, minWidth: minWithActionBody, padding: PADDING_TABLE_CELL }}></Column>

            </DataTable>
        </>
    }


}

const CustomColumn = (field: string, header: string, minWidth = "") => {
    let sortable = field ? true : false;
    if (minWidth) {
        return <Column field={field} header={header} sortable={sortable} style={{ fontSize: FONT_SIZE_TABLE, padding: PADDING_TABLE_CELL, minWidth: minWidth }}></Column>
    }
    else {
        return <Column field={field} header={header} sortable={sortable} style={{ fontSize: FONT_SIZE_TABLE, padding: PADDING_TABLE_CELL }}></Column>
    }
}

const CustomColumnBody = (field: string, header: string, body: any, minWidth = "") => {
    let sortable = field ? true : false;
    if (minWidth) {
        return <Column body={body} field={field} header={header} sortable={sortable} style={{ fontSize: FONT_SIZE_TABLE, padding: PADDING_TABLE_CELL, minWidth: minWidth }}></Column>
    }
    else {
        return <Column body={body} field={field} header={header} sortable={sortable} style={{ fontSize: FONT_SIZE_TABLE, padding: PADDING_TABLE_CELL }}></Column>
    }

}

export const WithActionBody = "14rem"
export const FONT_SIZE_TABLE = '14px';
export const PADDING_TABLE_CELL = '6px';