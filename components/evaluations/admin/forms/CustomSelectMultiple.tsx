import { InputText } from "primereact/inputtext";
import Select from 'react-select';

interface PropsCustomSelectMultiple {
  label?:string;
  options: any[];
  optionLabel: string;
  optionValue: string;
  values?: any[];
  onChange: any;
  maxMenuHeight?:number,
  isClearable?:boolean;
}
const CustomSelectMultiple = ({ label="Seleccionar formas padre", options, optionLabel, optionValue, onChange, values = [], maxMenuHeight = 180, isClearable=true }: PropsCustomSelectMultiple) => {



  const optionsSelect = () => {
    const dataValues: any[] = []
    const dataOptions = options.map((item: any) => {
      let value = item[optionValue];
      let label = item[optionLabel];
      const dataOption = {
        value, label
      }
      return dataOption;
    })
    values.forEach(value => {
      let index = dataOptions.findIndex((dataOption)=> dataOption.value == value); 
      if (index != -1) {
        dataValues.push(dataOptions[index]);
      }
    });
  


    return [dataOptions, dataValues];
  }

  const onChangeSelected = (objects: any) => {
    let values = objects.map((item: any) => {
      return item.value;
    })
    onChange(values);

  }

  const [dataOptions, dataValues] = optionsSelect();
  return (
    <div className="p-field">
      <label htmlFor="a" className="my-1 block">{label}</label>
      <Select
        isMulti
        name="colors"
        options={dataOptions}
        className="basic-multi-select"
        classNamePrefix="select"
        onChange={(values) => {
          onChangeSelected(values);
        }}
        value={dataValues}
        maxMenuHeight={maxMenuHeight}
        closeMenuOnSelect={false}
        isClearable={isClearable}
        placeholder="Seleccionar..."
        noOptionsMessage={() => (<div> No se encontraron resultados </div>)}
      />


    </div>
  )
}

export default CustomSelectMultiple
