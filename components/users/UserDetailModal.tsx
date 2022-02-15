import { Badge } from "primereact/badge";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"

const UserDetailModal = ({ user, visible, close }: any) => {


  const closeModal = () => {
    close();
  }
  const renderFooter = () => {
    return (
      <div>
        <Button label="Cerrar" className=" p-button-sm p-button-info" onClick={closeModal} autoFocus />
      </div>
    );
  }

  return (
    <Dialog dismissableMask={true} draggable={false} header="Usuario" visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={closeModal}>

      <div className="grid  md:grid-cols-4 mx-1 text-sm ">
        <div className="font-medium ">Nombres</div>
        <div className="col-span-3 text-gray-500">{user?.name}</div>
      </div>
      <hr className="my-4"></hr>
      <div className="grid  md:grid-cols-4 mx-1 text-sm ">
        <div className="font-medium ">Apellidos</div>
        <div className="col-span-3 text-gray-500">{user?.surname}</div>
      </div>
      <hr className="my-4"></hr>
      <div className="grid  md:grid-cols-4 mx-1 text-sm ">
        <div className="font-medium ">Email</div>
        <div className="col-span-3 text-gray-500">{user?.email}</div>
      </div>
     
      <hr className="my-4"></hr>
      <div className="grid  md:grid-cols-4 mx-1 text-sm ">
        <div className="font-medium ">Teléfono</div>
        <div className="col-span-3 text-gray-500">{user?.phone}</div>
      </div>
     
      <hr className="my-4"></hr>
      <div className="grid  md:grid-cols-4 mx-1 text-sm ">
        <div className="font-medium ">Autenticación</div>
        <div className="col-span-3 text-gray-500">

          {user?.sso === 1 ?
            <Badge value={"Azure"} className="mr-2" severity="info"></Badge>
            :
            <Badge value={"Correo"} className="mr-2" severity="success"></Badge>
          }
        </div>
      </div>
      <hr className="my-4"></hr>
      <div className="grid  md:grid-cols-4 mx-1 text-sm ">
        <div className="font-medium ">Rol</div>
        <div className="col-span-3 text-gray-500">{user?.roles.map((itemRole: any, index: number) => (
          <Badge key={index} value={itemRole.name} className="mr-2"></Badge>
        ))}
        </div>
      </div>
      <hr className="my-4"></hr>

    </Dialog>
  )
}

export default UserDetailModal
