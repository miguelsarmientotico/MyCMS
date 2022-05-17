import { InputText } from "primereact/inputtext";

const CustomInput = ({ label, name, value, onChange, onBlur, errors, touchedError, help, className=""}: any) => {

  const closeModal = () => {
    close();
  }

  return (
    <div className="p-field">
      <label htmlFor={name} className={`my-1 block ${className}`}>{label}</label>
      <InputText
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        id={name}
        aria-describedby={label}
        className={`p-inputtext-sm w-full ${touchedError ? 'p-invalid block' : ''}`} />

      {
        touchedError ? (
          <small  className="p-error p-d-block">{errors}</small>
        ) :  <small  className="block text-gray-500">{help}</small>
      }
       
    </div>
  )
}

export default CustomInput
