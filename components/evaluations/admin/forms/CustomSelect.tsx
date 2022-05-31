import { InputText } from "primereact/inputtext";
import Select from 'react-select';

interface PropsCustomSelect {
  label: string;
  options: any[];
  optionLabel: string;
  optionValue: string;
  onChange: any;
  value: any;
  maxMenuHeight?: number
}
const CustomSelect = ({ label, options, optionLabel, optionValue, onChange, value, maxMenuHeight = 180 }: PropsCustomSelect) => {

  const optionsSelect = () => {
    let dataValue = null
    const dataOptions = options.map((item: any) => {
      let value = item[optionValue];
      let label = item[optionLabel];
      const dataOption = {
        ...item,
        value, label,
      }
      return dataOption;
    })

    let index = dataOptions.findIndex((dataOption) => dataOption.value == value);
    if (index != -1) {
      dataValue = dataOptions[index];
    }
    return [dataOptions, dataValue];
  }



  const [dataOptions, dataValue] = optionsSelect();
  return (
    <div className="p-field">
      <label htmlFor="a" className="my-1 block">{label}</label>
      <Select
        name="colors"
        placeholder="Seleccionar..."
        options={dataOptions}
        classNamePrefix="select"
        onChange={onChange}
        value={dataValue}
        maxMenuHeight={maxMenuHeight}
      />


    </div>
  )
}

export default CustomSelect
