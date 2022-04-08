import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";

const CustomInputArea = ({ label, name, value, onChange, onBlur, errors, touchedError }: any) => {



  const closeModal = () => {
    close();
  }

  return (
    <div className="p-field">
      <label htmlFor={name} className="my-1 block">{label}</label>
      <InputTextarea name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        id={name} aria-describedby={label} className={`p-inputtext-sm w-full ${touchedError ? 'p-invalid block' : ''}`} 
        rows={1} 
        cols={60}
        autoResize 
        
        />

      {
        touchedError ? (
          <small id="username2-help" className="p-error p-d-block">{errors}</small>
        ) : null
      }
    </div>
  )
}

export default CustomInputArea
