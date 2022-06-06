import React from 'react';
import { MapMode } from 'types/ConstantesShape';
import DropdownModeMap from '../../utils/DropdownModeMap';
import LoadMapBack from '../../utils/LoadMapBack';

interface PropsHUD {
  changeModeMap: (modo: MapMode) => void,
  modeMap: MapMode;
  load: boolean;
}

const HUD = ({ changeModeMap, modeMap, load }: PropsHUD) => {

  return (
    <LoadMapBack load={load}>
      <div>
        <div className='fixed top-40 right-4 '>
          <DropdownModeMap changeModeMap={changeModeMap} modeMap={modeMap} ></DropdownModeMap>
        </div>
      </div>
    </LoadMapBack>

  );
}

export default React.memo(HUD);