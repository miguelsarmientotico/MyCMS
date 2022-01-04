import { touchmove } from "dom7";
import { Badge } from "primereact/badge";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { InputText } from "primereact/inputtext";

const CustomInput = ({ label, name, value, onChange, onBlur, errors, touchedError }: any) => {


  
  const closeModal = () => {
    close();
  }


  return (
    <div className="p-field">
      <label htmlFor={name} className="my-1 block">{label}</label>
      <InputText name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        id={name} aria-describedby={label} className={`p-inputtext-sm w-full ${touchedError ? 'p-invalid block' : ''}`} />

      {
        touchedError ? (
          <small id="username2-help" className="p-error p-d-block">{errors}</small>
        ) : null
      }
    </div>
  )
}

export default CustomInput
