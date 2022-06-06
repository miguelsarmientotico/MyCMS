import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import DropdownModeMap from 'components/procedures/maps/utils/DropdownModeMap';
import LoadMapBack from 'components/procedures/maps/utils/LoadMapBack';
import { Dropdown } from 'primereact/dropdown';
import React from 'react';
import { MapMode } from 'types/ConstantesShape';


interface PropsActionButtonLazo {
  changeModeMap: (modo: MapMode) => void,
  load: boolean;
  modeMap: MapMode;
}

const items = [
  { label: 'CREAR', value: MapMode.CREATE },
  { label: 'TODOS', value: MapMode.SHOW_ALL },
]
const HUD = ({load, changeModeMap, modeMap }: PropsActionButtonLazo) => {

  return (
    <LoadMapBack load={load}>
    <div>
      <div className='fixed top-40 right-4 '>
        <DropdownModeMap changeModeMap={changeModeMap} modeMap={modeMap} options={items} />
      </div>
    </div>
  </LoadMapBack>

  );
}

export default React.memo(HUD);