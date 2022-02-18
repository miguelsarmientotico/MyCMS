import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import Link from 'next/link'
import { IMG_ERROR_GIF, PAGE_HOME_USER } from "types/Constantes";
const ErrorExamCheckModal = ({ visible, close }: any) => {

  const header = () => {
    return (<div className="text-red-600 text-center">Ocurrio un error</div>)
  }
  return (
    <Dialog header={header} draggable={false} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} onHide={close}>
      <div className="text-center">
      <img src={IMG_ERROR_GIF} className="error-gift-exam"></img>
      </div>
      
      <div className="text-center">
        Usted se encuentra fuera de la fecha de los limites del examen. Intentelo nuevamente
      </div>
      <div className="text-center mt-4">
        <Link href={PAGE_HOME_USER}>
          <Button label="Finalizar Examen" className="p-button-link" />
        </Link>
      </div>


    </Dialog>
  )
}

export default ErrorExamCheckModal
