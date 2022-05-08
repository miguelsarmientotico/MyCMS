import { InputText } from "primereact/inputtext";
import Select from 'react-select';

interface PropsCustomSelectMultiple {
  options: any[];
  optionLabel: string;
  optionValue: string;
  values?: any[];
  onChange: any;
}
const CustomSelectMultiple = ({ options, optionLabel, optionValue, onChange, values = [] }: PropsCustomSelectMultiple) => {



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
      <label htmlFor="a" className="my-1 block">Seleccionar formas padre</label>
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
        maxMenuHeight={180}
        closeMenuOnSelect={false}

      />


    </div>
  )
}

export default CustomSelectMultiple
