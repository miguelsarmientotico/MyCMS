import { createShape, editeShape } from 'api/FetchData/maps_shapes/ShapesFetch';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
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

  const { data: session, status } = useSession()

  const updateStatus = (item: any, status: any) => {
    console.log("antes", shapes)
    const newArray = shapes.map((sItem: any) => {
      if (item == sItem.id) {
        console.log(item)
        return { ...sItem, status: status }
      }
      return { ...sItem };
    })
    setShapes(newArray);
  }

  const setLoading = () => {
    const newArray = shapes.map((item: any) => {
      return {
        ...item,
        status: 1
      }
    })
    console.log("loading", newArray);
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

  const router = useRouter();


  const saveShapes = async () => {
    setLoading();
    await resolveAfter2Seconds(1500);
    console.log("mas antes", shapes);

    for await (const shape of shapes) {
      try {
        if (shape.map_id)
          createShape(shape, session?.accessToken);
        else
          editeShape(shape.id, shape, session?.accessToken);
      } catch (error) {
        updateStatus(shape, 3)
      }
    }

    setRestartStatus();
    setDisplayModalShapeSave(false);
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
                    {shape?.status == 0 && <i className='pi pi-circle text-yellow-400' />}
                    {shape?.status == 1 && <i className='pi pi-spin pi-spinner text-green-500' />}
                    {shape?.status == 2 && <i className='pi pi-check text-green-500' />}
                    {shape?.status == 3 && <i className='pi pi-times text-red-500' />}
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