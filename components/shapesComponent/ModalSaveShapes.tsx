import { Dialog } from 'primereact/dialog'
import React from 'react'

function resolveAfter2Seconds(t: any) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve('resolved');
    }, t);
  });
}

const ModalSaveShapes = ({ shapes, setShapes, displayModalShapeSave, setDisplayModalShapeSave }: any) => {

  const updateStatus = (item: any, status: any) => {
    const newArray = shapes.map((sItem: any) => {
      if (item == sItem.id) {
        console.log(item)
        return { ...sItem, status: status }
      }
      return { ...sItem, status: 1 };
    })
    console.log(newArray)
    setShapes(newArray);
  }

  const setLoading = () => {
    const newArray = shapes.map((item: any) => {
      return {
        ...item,
        status: 1
      }
    })
    console.log(newArray);
    setShapes(newArray)
  }

  const setRestartStatus = () => {
    const newArray = shapes.map((item: any) => {
      return {
        ...item,
        status: 0
      }
    })
    setShapes(newArray)
  }


  const saveShapes = async () => {
    setLoading();
    await resolveAfter2Seconds(1500);

    for await (const shape of shapes) {
      try {
        await resolveAfter2Seconds(2500);
        updateStatus(shape.id, 2)
      } catch (error) {
        updateStatus(shape, 3)
      }
    }
    await resolveAfter2Seconds(8000);
    setRestartStatus();
  }

  const Footer = (
    <div>
      <div className='space-y-3 mb-16'>
        <div className='flex space-y-5'>
        </div>
        <div className='flex m-3 px-3 absolute bottom-0 right-0'>
          <div className='text-white bg-green-500 rounded-md hover:bg-green-600 p-2 m-2 cursor-pointer'
            onClick={async () => {
              await saveShapes();
            }} >
            Agregar
          </div>
          <div className='text-white bg-red-500 rounded-md hover:bg-red-600 p-2 m-2 cursor-pointer'
            onClick={() => {

              setDisplayModalShapeSave(false);
            }}>Cancelar</div>
        </div>
      </div>
    </div>
  )

  return (
    <div>
      <div className="fixed top-1/2 left-5 z-100" onClick={() => { setDisplayModalShapeSave(true) }}>
        <i className="pi pi-save text-white bg-var2-pantone-inco p-2 rounded-lg shadow-navbtn hover:shadow-navbtn-focus transition duration-200 cursor-pointer"
          style={{ 'fontSize': '1.5em' }}
        />
      </div>
      <Dialog header={<div>Guardar Shapes</div>} footer={Footer} onHide={() => setDisplayModalShapeSave(false)} visible={displayModalShapeSave} style={{ width: '60vw' }} >
        <div>
          <div>
            <div>
              <p className='font-bold text-xl'>Se guardaran los siguientes shapes de Identificador:</p>
            </div>
            {
              shapes?.map((shape: any) => {
                return (
                  <p>Forma Interactiva: <span className='font-semibold'>{shape.item_shape}</span>
                  </p>
                )
              })
            }
          </div>

        </div>

      </Dialog>
    </div>
  )
}

export default ModalSaveShapes