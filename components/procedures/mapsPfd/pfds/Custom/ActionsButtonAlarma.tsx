import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import { Dropdown } from 'primereact/dropdown';
import React from 'react';
import { MapMode } from 'types/ConstantesShape';


interface PropsActionButtonLazo {
  changeModeMap: (modo: MapMode) => void,
  modeMap: MapMode;
}

const items = [
  { label: 'CREAR', value: MapMode.CREATE },
  { label: 'EDITAR', value: MapMode.EDIT },
  { label: 'TODOS', value: MapMode.SHOW_ALL },
]
const ActionsButtonAlarma = ({ changeModeMap, modeMap }: PropsActionButtonLazo) => {


  const onChange = (e: any) => {
    changeModeMap(e.value);
  }

  return (
    <div>
      <div className='relative ' style={{ zIndex: 1100 }}>
        <div className="fixed top-2 left-4" >
          <CustomButtonBack></CustomButtonBack>
        </div>

        <div className='fixed top-40 right-4 text-xs'>
          <div id="action-dropdowm-planos" className='bg-var2-pantone-inco rounded-lg shadow-navbtn hover:shadow-navbtn-focus transition duration-200 cursor-pointer'>
            <Dropdown className="w-34 p-1" value={modeMap} options={items} onChange={onChange} optionLabel="label" optionValue='value' placeholder="Select a City" />
          </div>
        </div>
      </div>
    </div>

  );
}

export default React.memo(ActionsButtonAlarma);