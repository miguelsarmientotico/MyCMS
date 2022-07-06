import CustomSelect from "components/evaluations/admin/forms/CustomSelect"
import { TYPE_EXAMENES_CON_RESULTADO } from "../resultados/tableResultExam";

const options = [
    { label: "Todos", value: 0 },
    { label: "Exámenes Resueltos", value: 4 },
  ]

interface PropsFilterResultStatus {
    value: any;
    onChange: (value: any) => void;
}
export const FilterResultStatus = ({ value, onChange }: PropsFilterResultStatus) => {

    const handleChange = (e: any) => {
        onChange(e.value);
    }
    return (
        <>
            <div className='w-72'>
                <CustomSelect
                    label=""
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