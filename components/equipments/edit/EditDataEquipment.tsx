import React, { useState } from 'react'
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';


const EditDataEquipment = ({ equipment, session }: any) => {

  const [desc01, setDesc01] = useState('');
  const [desc02, setDesc02] = useState('');
  return (
    <div>

      <InputTextarea rows={5} cols={60} value={desc01} onChange={(e) => setDesc01(e.target.value)} autoResize />

    </div>
  )
}

export default EditDataEquipment
