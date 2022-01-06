import React, { useState} from 'react';
import { InputText } from 'primereact/inputtext';
import { Editor } from 'primereact/editor';
import { InputTextarea } from 'primereact/inputtextarea';

interface Alarma {
  item: string;
  tag: string;
  description: string;
  cause: string;
  solution: string;
}

const postAlarma = (alarma: Alarma) => {
  console.log(alarma)

}

const AddAlarma = () => {

  const [valueItem, setValueItem] = useState<string>('');
  const [valueTag, setValueTag] = useState<string>('');
  const [valueDescription, setValueDescription] = useState<string>('');
  const [valueCause, setValueCause] = useState<string>('');
  const [valueSolution, setValueSolution] = useState<string>('');

  return (
    <div className="px-12">
      <div className="px-12 py-6 shadow-2xl p-shadow-22 card rounded-3xl">
        <div className="p-fluid p-grid space-y-4">
          <div className="p-field p-col-12 p-md-4 space-y-2">
              <label htmlFor="inputtext">Item</label>
              <InputText id="inputtext" value={valueItem} onChange={(e) => setValueItem(e.target.value)} />
          </div>
          <div className="p-field p-col-12 p-md-4 space-y-2">
              <label htmlFor="inputtext">Tag</label>
              <InputText id="inputtext" value={valueTag} onChange={(e) => setValueTag(e.target.value)} />
          </div>
          <div className="p-field p-col-12 p-md-4 space-y-2">
              <label htmlFor="textarea">Descripcion</label>
            <Editor style={{ height: '80px' }} value={valueDescription} onTextChange={(e) => setValueDescription(e.htmlValue!)} />
          </div>
          <div className="p-field p-col-12 p-md-4 space-y-2">
              <label htmlFor="textarea">Causas</label>
            <Editor style={{ height: '120px' }} value={valueCause} onTextChange={(e) => setValueCause(e.htmlValue!)} />
          </div>
          <div className="p-field p-col-12 p-md-4 space-y-2">
              <label htmlFor="textarea">Solucion</label>
            <Editor style={{ height: '120px' }} value={valueSolution} onTextChange={(e) => setValueSolution(e.htmlValue!)} />
          </div>
          <div className="flex justify-end space-x-8">
            <button className="px-8 py-2 text-lg font-semibold text-white bg-red-700 rounded-3xl">
              Limpiar
            </button>
            <button className="px-8 py-2 text-lg font-semibold text-white bg-indigo-700 rounded-3xl" onClick={() => postAlarma({
              item: valueItem, 
              tag: valueTag, 
              description: valueDescription, 
              cause: valueCause, 
              solution: valueSolution
            })}>
              Anadir
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddAlarma;
