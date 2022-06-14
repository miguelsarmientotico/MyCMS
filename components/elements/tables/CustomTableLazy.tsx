import React, { useRef, useState } from 'react'
import { tableCurrentPageReportTemplate, tableEmptyMessage, tablePaginatorTemplate, tableResponsiveLayout, tableRows, tableRowsPerPageOptions, tableSize } from 'types/Constantes';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { CustomDataTableColums, FONT_SIZE_TABLE, PADDING_TABLE_CELL, WithActionBody } from './CustomTable';


interface PropsTableHeader {
    title: string;
    search?: string;
}
export const CustomTableHeader = ({ title, search = "" }: PropsTableHeader) => {
    return <div className="table-header">
        <h5 className="text-gray-600">{title}</h5>
        {search && <div className='text-sm font-semibold'>filtro = "{search}"</div>}
    </div>
}

interface PropsCustomDataTableLazy {
    titulo: string,
    search?: string;
    value: any[],
    selection: any[] | null,
    onSelectionChange: any,
    actions: any; // Acciones dentro de la tabla: Crear, Modificar ...
    colums: CustomDataTableColums[];
    isSelection?: boolean,
    minWithActionBody?: any;
    lazyParams: {
        first: number;
        rows: number;
        page: number;
    }
    totalRecords: number;
    onPage: (e: any) => void;
    loading: boolean;
}


export const CustomDataTableLazy = ({ titulo, search, value, lazyParams, totalRecords, onPage, loading, selection, onSelectionChange, actions, colums, isSelection = true, minWithActionBody = WithActionBody }: PropsCustomDataTableLazy) => {

    const dt = useRef(null);
    const header = (
        <CustomTableHeader title={titulo} search={search} />
    );

    if (isSelection) {
        return <>
            <DataTable
                value={value} lazy dataKey="id"
                selectionMode="checkbox"
                paginator
                first={lazyParams.first}
                rows={lazyParams.rows}
                totalRecords={totalRecords}
                onPage={onPage}
                loading={loading}
                ref={dt}
                selection={selection}
                onSelectionChange={onSelectionChange}
                header={header}
                size={tableSize}
                rowsPerPageOptions={tableRowsPerPageOptions}
                paginatorTemplate={tablePaginatorTemplate}
                currentPageReportTemplate={tableCurrentPageReportTemplate}
                emptyMessage={tableEmptyMessage}
                responsiveLayout={tableResponsiveLayout}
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
                value={value} lazy dataKey="id"
                paginator
                first={lazyParams.first}
                rows={lazyParams.rows}
                totalRecords={totalRecords}
                onPage={onPage}
                loading={loading}
                ref={dt}
                header={header}
                size={tableSize}
                rowsPerPageOptions={tableRowsPerPageOptions}
                paginatorTemplate={tablePaginatorTemplate}
                currentPageReportTemplate={tableCurrentPageReportTemplate}
                emptyMessage={tableEmptyMessage}
                responsiveLayout={tableResponsiveLayout}
            >
                {colums.map(item => {
                    if (item.body) {
                        return CustomColumnBody(item.name, item.title, item.body, item.minWidth)
                    } else {
                        return CustomColumn(item.name, item.title, item.minWidth)
                    }

                })}
                <Column header="ACCIONES" body={(rowData) => actions(rowData)} style={{ fontSize: FONT_SIZE_TABLE, minWidth: minWithActionBody, padding: PADDING_TABLE_CELL }}></Column>

            </DataTable>
        </>
    }


}

const CustomColumn = (field: string, header: string, minWidth = "") => {
    if (minWidth) {
        return <Column field={field} header={header} style={{ fontSize: FONT_SIZE_TABLE, padding: PADDING_TABLE_CELL, minWidth: minWidth }}></Column>
    }
    else {
        return <Column field={field} header={header} style={{ fontSize: FONT_SIZE_TABLE, padding: PADDING_TABLE_CELL }}></Column>
    }
}

const CustomColumnBody = (field: string, header: string, body: any, minWidth = "") => {

    if (minWidth) {
        return <Column body={body} field={field} header={header} style={{ fontSize: FONT_SIZE_TABLE, padding: PADDING_TABLE_CELL, minWidth: minWidth }}></Column>
    }
    else {
        return <Column body={body} field={field} header={header} style={{ fontSize: FONT_SIZE_TABLE, padding: PADDING_TABLE_CELL }}></Column>
    }

}


