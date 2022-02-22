
import { InputText } from "primereact/inputtext";
import ButtonAddonCheck from "./ButtonAddonCheck";
import ButtonAddonCircle from "./ButtonAddonCircle";
import ButtonAddonDelete from "./ButtonAddonDelete";

const CustomOptionQuestion = ({ option, selectOption, deleteOption, onChange }: any) => {


  return (
    <div>
      <div className="p-inputgroup">
        {option.checked ? <ButtonAddonCheck onClick={selectOption}></ButtonAddonCheck> : <ButtonAddonCircle onClick={selectOption}></ButtonAddonCircle>}
        <InputText className="p-inputtext-sm" value={option.value} onChange={onChange} />
        <ButtonAddonDelete onClick={deleteOption}></ButtonAddonDelete>
      </div>
      <small className="p-error p-d-block">{option.errorMessage}</small>
    </div>
  )
}

export default CustomOptionQuestion
