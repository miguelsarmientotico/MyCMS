import React, { useState} from 'react';
import { InputText } from 'primereact/inputtext';

interface Alarma {
  titulo: string;
}

const postAlarma = (alarma: Alarma) => {
  console.log(alarma)

}

const AddCategory = () => {
  const [valueTitulo, setValueTitulo] = useState<string>('');

  return (
    <div className="px-12">
      <div className="px-12 py-6 shadow-2xl p-shadow-22 card rounded-3xl">
        <div className="p-fluid p-grid space-y-4">
          <div className="p-field p-col-12 p-md-4 space-y-2">
              <label htmlFor="inputtext">Titulo</label>
              <InputText id="inputtext" value={valueTitulo} onChange={(e) => setValueTitulo(e.target.value)} />
          </div>
          <div className="flex justify-end space-x-8">
            <button className="px-8 py-2 text-lg font-semibold text-white bg-red-700 rounded-3xl">
              Limpiar
            </button>
            <button className="px-8 py-2 text-lg font-semibold text-white bg-indigo-700 rounded-3xl" onClick={() => postAlarma({
              titulo: valueTitulo,
            })}>
              Anadir
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddCategory;
