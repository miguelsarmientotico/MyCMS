import { InputText } from "primereact/inputtext";
import { useState } from "react";

const CustomInputPassword = ({ label, name, value, onChange, onBlur, errors, touchedError }: any) => {

  const [show, setShow] = useState<any>(false);
  
  const closeModal = () => {
    close();
  }


  return (
    <div className="p-field">
      <label htmlFor={name} className="my-1 block">{label}</label>
      <span className="p-input-icon-right w-full">
        <i className={show ? "pi pi-eye" : "pi pi-eye-slash"} onClick={() => setShow(!show)} />
        <InputText name={name}
          value={value}
          type={show ? "text" : "password"}
          onChange={onChange}
          onBlur={onBlur}
          id={name} aria-describedby={label} className={`p-inputtext-sm w-full ${touchedError ? 'p-invalid block' : ''}`} />

      </span>
      {
        touchedError ? (
          <small id="username2-help" className="p-error p-d-block">{errors}</small>
        ) : null
      }
    </div>
  )
}

export default CustomInputPassword
