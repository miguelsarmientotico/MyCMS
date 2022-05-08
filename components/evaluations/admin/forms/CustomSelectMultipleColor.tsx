import { InputText } from "primereact/inputtext";
import Select, { StylesConfig } from 'react-select';

interface PropsCustomSelectMultiple {
  options: any[];
  optionLabel: string;
  optionValue: string;
  values?: any[];
  onChange: any;
}




const CustomSelectMultipleColor = ({ options, optionLabel, optionValue, onChange, values = [] }: PropsCustomSelectMultiple) => {

  const formatOptionLabelColor = (data: any) => {
    return (
      <div className="">
        <div className='flex flex-row items-center'>
          <div>
            <div className="w-4 h-4" style={{ backgroundColor: data.color, borderRadius: "", border:"0.5px solid #000"}} ></div>
          </div>

          <div className="ml-1.5">
            {data.label}
          </div>
        </div>
      </div>

    );
  }


  const optionsSelect = () => {
    const dataValues: any[] = []
    const dataOptions = options.map((item: any) => {
      let value = item[optionValue];
      let label = item[optionLabel]
      let color = item.color_shape;
      const dataOption = {
        value, label, color
      }
      return dataOption;
    })

    values.forEach(value => {
      let index = dataOptions.findIndex((dataOption) => dataOption.value == value);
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
        formatOptionLabel={formatOptionLabelColor}
      />


    </div>
  )
}

export default CustomSelectMultipleColor
