
import { Button } from "primereact/button";
import CustomOptionQuestion from "./CustomOptionQuestion";

const CustomOptionsQuestion = ({ label, options, selectOption, deleteOption, addOption, onChange, errors }: any) => {


  return (
    <div>
      <div>{label}</div>
      {options.map((item: any, index: any) => (<div key={item.id} className="flex flex-wrap w-full my-2">
        <div className="w-full">
          < CustomOptionQuestion option={item}
            selectOption={() => selectOption(item)}
            deleteOption={() => deleteOption(item)}
            onChange={(e: any) => onChange(e, index)}>
          </CustomOptionQuestion>
        </div>
      </div>))}
      <small className="p-error p-d-block">{errors}</small>
      <div className="text-right">
        <Button label="Añadir Opción" className=" p-button-sm p-button-success text-right" onClick={addOption} />
      </div>
    </div>
  )
}

export default CustomOptionsQuestion
