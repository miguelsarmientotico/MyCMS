import { Dropdown } from "primereact/dropdown";

const CustomDropdown = ({ label, name, value, options, optionLabel, optionValue, placeholder, onChange, onBlur, errors, touchedError }: any) => {


  return (
    <div className="p-field">
      <label htmlFor={name} className="my-1 block">{label}</label>
      <Dropdown  value={value} name={name} options={options} onChange={onChange} optionLabel={optionLabel} optionValue={optionValue} className={`p-inputtext-sm w-full ${touchedError ? 'p-invalid block' : ''}`} placeholder={placeholder} />
      {
        touchedError ? (
          <small id="username2-help" className="p-error p-d-block">{errors}</small>
        ) : null
      }
    </div>
  )
}

export default CustomDropdown
