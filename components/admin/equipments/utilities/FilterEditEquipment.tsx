import CustomSelect from "components/evaluations/admin/forms/CustomSelect"
import { EnumEditEquipment } from "types/equipment/EquipmentPart";

const options =
    [{ value: EnumEditEquipment.VIDEO, label: "Editar Video" },
    { value: EnumEditEquipment.DATA, label: "Editar Datos" },
    { value: EnumEditEquipment.DOCUMENTOS, label: "Editar Documentos Asociados" },
        //    { value: EnumEditEquipment.INTERACTIVO, label: "Editar Interactivo" }
    ]

interface PropsFilterEditEquipment {
    value: any;
    onChange: (value: any) => void;
}
export const FilterEditEquipment = ({ value, onChange }: PropsFilterEditEquipment) => {

    const handleChange = (e: any) => {
        onChange(e.value);
    }
    return (
        <>
            <div className='w-full'>
                <CustomSelect
                    label=""
                    placeholder="Seleccione tipo de Edición"
                    options={options}
                    optionLabel={"label"}
                    optionValue={"value"}
                    value={value}
                    onChange={handleChange}
                ></CustomSelect>
            </div>
        </>
    )
}