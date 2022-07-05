import { getPlantById } from "api/FetchData/plantasvirtuales/PlantaVirtualService";
import { CustomButtonShowLink } from "components/elements/buttons/CustomButtonActionsBody";
import { useGetCustomSession } from "hooks/useCustomSession";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";

const Equipments = ({ equipments }: any) => {
  return <div className="mx-1 text-sm ">
    <div className="font-bold">EQUIPOS RELACIONADOS</div>
    <div className=" text-gray-500">
      <ol>
        {equipments.map((item: any) => {
          return <EquipmentItem equipment={item}></EquipmentItem>
        })}
      </ol>
    </div>
  </div>
}
const EquipmentItem = ({ equipment }: any) => {

  const valueDescription = () => {
    let value = equipment.name;
    if (equipment.code) {
      value += ` (${equipment.code})`;
    }
    return value;
  }
  return <li key={equipment} className="mb-1">{valueDescription()}</li>
}

const ModalDetailPlant = ({ plant, visible, close }: any) => {
  const [equipments, setEquipments] = useState<any>([]);
  const session = useGetCustomSession();

  const renderFooter = () => {
    return (
      <div>
        <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={closeModal} />
      </div>
    );
  }

  const getPlant = async (id: any) => {
    const res = await getPlantById(id, session?.accessToken);
    const payloadLevelData = await res.data;
    setEquipments(payloadLevelData.data.equipments);
  }
  const getCordenada = () => {
    if (plant?.coordinates_plant) {
      return JSON.parse(plant?.coordinates_plant);
    }
    return {
      latitud: "",
      longitud: ""
    }
  }
  useEffect(() => {
    if (visible) {
      getPlant(plant?.id);
    }

  }, [visible])

  const closeModal = () => {
    close();
    setEquipments([]);
  }



  return (
    <Dialog dismissableMask={true} draggable={false} header={`Planta Virtual: ${plant?.name}`} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={closeModal}>

      <div className="grid  md:grid-cols-4 mx-1 text-sm ">
        <div className="font-medium ">Nombres</div>
        <div className="col-span-3 text-gray-500">{plant?.name}</div>
      </div>
      <hr className="my-4"></hr>
      <div className="grid  md:grid-cols-4 mx-1 text-sm ">
        <div className="font-medium ">Código</div>
        <div className="col-span-3 text-gray-500">{plant?.code}</div>
      </div>
      <hr className="my-4"></hr>
      <div className="grid  md:grid-cols-4 mx-1 text-sm ">
        <div className="font-medium ">Path Compilado</div>
        <div className="col-span-3 text-gray-500">{plant?.description && <CustomButtonShowLink
          href={{
            pathname: "/plantasvirtuales",
            query: { path: plant?.description }
          }}
          label={plant?.description}
          target_blank={true}
        />}
        </div>
      </div>

      <hr className="my-4"></hr>
      <div className="grid  md:grid-cols-4 mx-1 text-sm ">
        <div className="font-medium ">Localización</div>
        <div className="col-span-3 text-gray-500">{plant?.location}</div>
      </div>

      <hr className="my-4"></hr>
      <div>

        <div className="grid grid-cols-2 gap-6">
          <div className="grid mx-1 text-sm ">
            <div><span className="font-medium">Latitud: </span> {getCordenada().latitud} </div>
          </div>
          <div className="grid mx-1 text-sm ">
            <div><span className="font-medium">Longitud: </span> {getCordenada().longitud} </div>
          </div>
        </div>
      </div>
      <hr className="my-4"></hr>
      <div className="grid  md:grid-cols-4  mx-1 text-sm ">
        <div className="font-medium">Imagen</div>
        <div className="col-span-3 text-gray-500">
          {plant?.image && <img src={plant.image} style={{ maxHeight: "15rem" }}></img>}
        </div>
      </div>
      <hr className="my-4"></hr>
      {equipments?.length > 0 && <Equipments equipments={equipments} />
      }
    </Dialog >
  )
}

export default ModalDetailPlant
