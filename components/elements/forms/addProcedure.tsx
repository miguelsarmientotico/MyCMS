import React, { useState} from 'react';
import { InputText } from 'primereact/inputtext';
import { Editor } from 'primereact/editor';
import { InputTextarea } from 'primereact/inputtextarea';

interface Alarma {
  name: string;
  code: string;
  file_id: number|string;
}

const postAlarma = (alarma: Alarma) => {
  console.log(alarma)

}

const AddProcedure = () => {
  const [valueName, setValueName] = useState<string>('');
  const [valueCode, setValueCode] = useState<string>('');
  const [valueFileID, setValueFileID] = useState<string>('');

  return (
    <div className="px-12">
      <div className="px-12 py-6 shadow-2xl p-shadow-22 card rounded-3xl">
        <div className="p-fluid p-grid space-y-4">
          <div className="p-field p-col-12 p-md-4 space-y-2">
              <label htmlFor="inputtext">Nombre</label>
              <InputText id="inputtext" value={valueName} onChange={(e) => setValueName(e.target.value)} />
          </div>
          <div className="p-field p-col-12 p-md-4 space-y-2">
              <label htmlFor="inputtext">Codigo</label>
              <InputText id="inputtext" value={valueCode} onChange={(e) => setValueCode(e.target.value)} />
          </div>
          <div className="p-field p-col-12 p-md-4 space-y-2">
              <label htmlFor="inputtext">File ID</label>
              <InputText id="inputtext" value={valueFileID} onChange={(e) => setValueFileID(e.target.value)} />
          </div>
          <div className="flex justify-end space-x-8">
            <button className="px-8 py-2 text-lg font-semibold text-white bg-red-700 rounded-3xl">
              Limpiar
            </button>
            <button className="px-8 py-2 text-lg font-semibold text-white bg-indigo-700 rounded-3xl" onClick={() => postAlarma({
              name: valueName,
              code: valueCode,
              file_id: valueFileID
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
