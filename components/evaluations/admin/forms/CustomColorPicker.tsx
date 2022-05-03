import { ColorPicker } from 'primereact/colorpicker';
import { InputText } from "primereact/inputtext";
import { InputMask } from 'primereact/inputmask';
import { REGEX_COLOR_HEXADECIMAL } from 'types/ConstantesShape';
interface PropsColorPicker {
  label: string,
  name: string,
  value: any,
  onChange: any;
  onBlur: any;
  errors: any,
  touchedError: any
}

const CustomColorPicker = ({ label, name, value, onChange }: any) => {

 
  return (
    <div className="p-field">
      <label className="my-1 block">{label}</label>
      <ColorPicker name={name} format="hex" value={value} onChange={onChange} />
      <small  className="block text-gray-500">Presione el sobre el color para cambiar</small>
    </div>
  )
}
export const CustomColorPickerInput = ({ label, name, value, onChange, onBlur, errors, touchedError }: PropsColorPicker) => {

 
  return (
    <div className="p-field">
      <label className="my-1 block">{label}</label>
      <div >
        <ColorPicker name={name} format="hex" value={value} onChange={onChange} />
        <div className='inline ml-4'>
          # <InputText name={name} value={value} onChange={onChange} onBlur={onBlur} className={`p-inputtext-sm w-24 ${touchedError ? 'p-invalid' : ''}`} maxLength={6} ></InputText>
        </div>


      </div>
      {
        touchedError && <small className="p-error p-d-block">{errors}</small>}
      <small className="block text-gray-500">Presione  sobre el color para cambiar</small>


    </div>
  )
}

export default CustomColorPicker
