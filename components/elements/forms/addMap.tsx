import React, { useState} from 'react';
import { InputText } from 'primereact/inputtext';

interface Alarma {
  code: string;
  title: string;
  description: string;
  file: string;
  type_data: string;
  procedure_id: string;
  type_id: string;
  parent_id: string;
}

const postAlarma = (alarma: Alarma) => {
  console.log(alarma)
}

const AddProcedure = () => {
  const [valueCode, setValueCode] = useState<string>('');
  const [valueTitle, setValueTitle] = useState<string>('');
  const [valueDescription, setValueDescription] = useState<string>('');
  const [valueFile, setValueFile] = useState<string>('');
  const [valueTypeData, setValueTipeData] = useState<string>('');
  const [valueProcedureId, setValueProcedureId] = useState<string>('');
  const [valueTypeId, setValueTypeId] = useState<string>('');
  const [valueParentId, setValueParentId] = useState<string>('');

  return (
    <div className="px-12">
      <div className="px-12 py-6 shadow-2xl p-shadow-22 card rounded-3xl">
        <div className="p-fluid p-grid space-y-4">
          <div className="p-field p-col-12 p-md-4 space-y-2">
              <label htmlFor="inputtext">Codigo</label>
              <InputText id="inputtext" value={valueCode} onChange={(e) => setValueCode(e.target.value)} />
          </div>
          <div className="p-field p-col-12 p-md-4 space-y-2">
              <label htmlFor="inputtext">Titulo</label>
              <InputText id="inputtext" value={valueTitle} onChange={(e) => setValueTitle(e.target.value)} />
          </div>
          <div className="p-field p-col-12 p-md-4 space-y-2">
              <label htmlFor="inputtext">Descripcion</label>
              <InputText id="inputtext" value={valueDescription} onChange={(e) => setValueDescription(e.target.value)} />
          </div>
          <div className="p-field p-col-12 p-md-4 space-y-2">
              <label htmlFor="inputtext">File</label>
              <InputText id="inputtext" value={valueFile} onChange={(e) => setValueFile(e.target.value)} />
          </div>
          <div className="p-field p-col-12 p-md-4 space-y-2">
              <label htmlFor="inputtext">Tipo de dato</label>
              <InputText id="inputtext" value={valueTypeData} onChange={(e) => setValueTipeData(e.target.value)} />
          </div>
          <div className="p-field p-col-12 p-md-4 space-y-2">
              <label htmlFor="inputtext">Id Procedimiento</label>
              <InputText id="inputtext" value={valueProcedureId} onChange={(e) => setValueProcedureId(e.target.value)} />
          </div>
          <div className="p-field p-col-12 p-md-4 space-y-2">
              <label htmlFor="inputtext">Id Tipo</label>
              <InputText id="inputtext" value={valueTypeId} onChange={(e) => setValueTypeId(e.target.value)} />
          </div>
          <div className="p-field p-col-12 p-md-4 space-y-2">
              <label htmlFor="inputtext">Id Padre</label>
              <InputText id="inputtext" value={valueParentId} onChange={(e) => setValueParentId(e.target.value)} />
          </div>
          <div className="flex justify-end space-x-8">
            <button className="px-8 py-2 text-lg font-semibold text-white bg-red-700 rounded-3xl">
              Limpiar
            </button>
            <button className="px-8 py-2 text-lg font-semibold text-white bg-indigo-700 rounded-3xl" onClick={() => postAlarma({
              code: valueCode,
              title: valueTitle,
              description: valueDescription,
              file: valueFile,
              type_data: valueTypeData,
              procedure_id: valueProcedureId,
              type_id: valueTypeId,
              parent_id: valueParentId
            })}>
              Anadir
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddProcedure;
