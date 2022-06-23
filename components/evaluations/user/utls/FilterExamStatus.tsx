import CustomSelect from "components/evaluations/admin/forms/CustomSelect"

const options = [
    { label: "Todos", value: 0 },
    { label: "Resolver Ahora", value: 1 },
    { label: "Exámenes Futuros", value: 2 },
    { label: "Exámenes Vencidos", value: 3 }
]

interface PropsFilterExamStatus {
    value: any;
    onChange: (value: any) => void;
}
export const FilterExamStatus = ({ value, onChange }: PropsFilterExamStatus) => {

    const handleChange = (e: any) => {
        onChange(e.value);
    }
    return (
        <>
            <div className='w-60'>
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