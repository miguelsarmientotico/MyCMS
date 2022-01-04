import { touchmove } from "dom7";
import { Badge } from "primereact/badge";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { InputText } from "primereact/inputtext";
import { Calendar } from 'primereact/calendar';
const CustomInputDate = ({ label, name, value, onChange, touchedError, errors}: any) => {

  return (
    <div className="p-field " >
      <label htmlFor={name} className="my-1 block">{label}</label>
      <input onChange={onChange} name={name} value={value} required type="datetime-local" className="w-full border focus:outline-none focus:text-gray-600 p-2 " />
      {
        touchedError ? (
          <small id="username2-help" className="p-error p-d-block">{errors}</small>
        ) : null
      }
    </div>
  )
}

export default CustomInputDate
