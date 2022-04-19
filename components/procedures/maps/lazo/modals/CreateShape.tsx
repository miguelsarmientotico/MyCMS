import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import CustomTextHtml from 'components/evaluations/admin/forms/CustomTextHtml';
import { useFormik } from 'formik';

import { Dialog } from 'primereact/dialog';
import React from 'react'
import { GithubPicker } from 'react-color'
import { Shape } from 'types/ShapeType';
import * as Yup from 'yup'
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
const CreateShape = ({ shapes, setShapes, displayCreateShape, setDisplayCreateShape, currentShape, map, coordenas, setCoordenas, addCoordenada }: any) => {

  const addShape = () => {
    setDisplayCreateShape(false);
    addCoordenada(currentShape);
  }


  const FooterModal = (
    <div className='space-y-3 mb-16'>
      <div className='flex space-y-5'>
      </div>
      <div className='flex m-3 p-3 absolute bottom-0 right-0'>
        <button className='text-white bg-green-500 rounded-md hover:bg-green-600 p-2 m-2' type='button'
          onClick={() => { addShape() }} >
          Agregar
        </button>
        <div className='text-white bg-red-500 rounded-md hover:bg-red-600 p-2 m-2 cursor-pointer'
          onClick={() => {
            setDisplayCreateShape(false);
          }}>Cancelar</div>
      </div>
    </div>
  )

  return (
    <div>
      <ConfirmDialog style={{ width: '450px' }} draggable={false} visible={displayCreateShape} onHide={() => setDisplayCreateShape(false)} message="¿Estás seguro de agregar esta forma al Plano?"
        header="Confirmación" accept={()=>{
          addShape() 
        }} reject={()=>{
          setDisplayCreateShape(false);
        }}
        acceptLabel="Si"
        rejectLabel='No'
        />




    </div>
  )
}

export default CreateShape