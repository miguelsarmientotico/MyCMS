
import CustomSelectMultiple from 'components/evaluations/admin/forms/CustomSelectMultiple';
import { useGetCustomSession } from 'hooks/useCustomSession';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import React, { useEffect, useState } from 'react'
import { getEquipmentsAll } from 'api/FetchData/rest/InteractivosFetch';
import { getPlantByIdEquipments } from 'api/FetchData/plantasvirtuales/PlantaVirtualService';
import { PlantEquipmentsUpdate } from 'types/plant/EquipmentPart';


interface PropsModalEquipments {
  visible: boolean;
  close: () => void;
  edit: (id: number, data: PlantEquipmentsUpdate) => Promise<any>;
  plant: any;
}

const ModalEquipments = ({ visible, close, edit, plant }: PropsModalEquipments) => {

  const session = useGetCustomSession();

  const [equipments, setEquipments] = useState<any>([]);
  const [currentEquipmentsIds, setCurrentEquipmentsIds] = useState<any[]>([]);



  const handleSubmit = async () => {
    let data = {
      name: plant.name,
      equipments: currentEquipmentsIds
    }
    edit(plant.id, data);
  }

  const setValues = async () => {
    const getCurrentEquipments = getPlantByIdEquipments(plant?.id, session?.accessToken);
    const getEquipments = getEquipmentsAll(session?.accessToken);
    let [currentEquipments, equipments] = await Promise.all([getCurrentEquipments, getEquipments]);

    const idsEquipments = currentEquipments.map((data: any) => data.id);
    setEquipments(equipments);
    setCurrentEquipmentsIds(idsEquipments);
  }

  useEffect(() => {
    if (visible) {
      resetForm();
      setValues();
    }

  }, [visible]);

  const resetForm = () => {
    setEquipments([]);
    setCurrentEquipmentsIds([]);

  }

  const footer = (
    <React.Fragment>
      <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={close} />
      <Button label="Guardar" icon="pi pi-save" className="" onClick={() => { handleSubmit() }} />

    </React.Fragment>
  );

  const handleChangeShape = (values: any) => {
    setCurrentEquipmentsIds(values);
  }

  return (
    <div>
      <Dialog draggable={false} header={"Equipos Asociados"} visible={visible} footer={footer}
        breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw', minHeight: "32rem" }} onHide={close}>

        <div className='text-sm text-pantone-325 font-semibold uppercase'><span className=''></span> {plant?.name}</div>

        <div className='text-sm'>
          <CustomSelectMultiple
            label='Seleccionar Equipos'
            options={equipments}
            optionLabel={"code_name"}
            optionValue="id"
            onChange={handleChangeShape}
            values={currentEquipmentsIds}
            maxMenuHeight={180}
            isClearable={false}

          />
        </div>

      </Dialog>
    </div>
  )
}

export default ModalEquipments