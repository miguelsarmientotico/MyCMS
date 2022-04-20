import { ColorPicker } from 'primereact/colorpicker';
import { InputText } from "primereact/inputtext";

interface PropsColorPicker {
  label:string,
  name: string,
  value:any,
  onChange:any
}
const CustomColorPicker = ({ label, name, value, onChange }: PropsColorPicker) => {

 
  return (
    <div className="p-field">
      <label className="my-1 block">{label}</label>
      <ColorPicker name={name} format="hex" value={value} onChange={onChange} />
      <small  className="block text-gray-500">Presione el sobre el color para cambiar</small>
    </div>
  )
}

export default CustomColorPicker
