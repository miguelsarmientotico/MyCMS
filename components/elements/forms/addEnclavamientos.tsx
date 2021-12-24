import React, { useState} from 'react';
import { InputText } from 'primereact/inputtext';
import { Editor } from 'primereact/editor';
import { InputTextarea } from 'primereact/inputtextarea';

interface Alarma {
  item: string;
  tag: string;
  description: string;
  consequence: string;
}

const postAlarma = (alarma: Alarma) => {
  console.log(alarma)

}

const AddEnclavamientos = () => {

  const [valueItem, setValueItem] = useState<string>('');
  const [valueTag, setValueTag] = useState<string>('');
  const [valueDescription, setValueDescription] = useState<string>('');
  const [valueConsequence, setValueConsequence] = useState<string>('');

  return (
    <div className="px-12">
      <div className="px-12 py-10 shadow-2xl card rounded-3xl">
        <div className="p-fluid p-grid space-y-10">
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
              <label htmlFor="textarea">Consecuencia</label>
            <Editor style={{ height: '160px' }} value={valueConsequence} onTextChange={(e) => setValueConsequence(e.htmlValue!)} />
          </div>
          <div className="flex justify-end space-x-8">
            <button className="px-8 py-2 text-lg font-semibold text-white bg-red-700 rounded-3xl">
              Limpiar
            </button>
            <button className="px-8 py-2 text-lg font-semibold text-white bg-indigo-700 rounded-3xl" onClick={() => postAlarma({
              item: valueItem, 
              tag: valueTag, 
              description: valueDescription, 
              consequence: valueConsequence
            })}>
              Anadir
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddEnclavamientos;
