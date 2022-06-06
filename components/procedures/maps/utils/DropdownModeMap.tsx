import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import { CustomLoadMap } from 'components/evaluations/admin/utilities/CustomSpinner';
import { Dropdown } from 'primereact/dropdown';
import React from 'react';
import { MapMode } from 'types/ConstantesShape';


interface PropsDropdownModeMap {
  changeModeMap: (modo: MapMode) => void,
  modeMap: MapMode;
  options?: {label:string, value: MapMode}[];
}

const items = [
  { label: 'CREAR', value: MapMode.CREATE },
  { label: 'EDITAR', value: MapMode.EDIT },
  { label: 'TODOS', value: MapMode.SHOW_ALL },
]
const DropdownModeMap = ({ changeModeMap, modeMap, options = items}: PropsDropdownModeMap) => {

  const onChange = (e: any) => {
    changeModeMap(e.value);
  }

  return (
    <div id="action-dropdowm-planos" className='bg-var2-pantone-inco rounded-lg shadow-navbtn hover:shadow-navbtn-focus transition duration-200 cursor-pointer text-xs'>
      <Dropdown className="w-34 p-1" value={modeMap} options={options} onChange={onChange} optionLabel="label" optionValue='value' placeholder="Select a City" />
    </div>
  );
}

export default React.memo(DropdownModeMap);