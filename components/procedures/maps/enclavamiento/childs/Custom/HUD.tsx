import DropdownModeMap from 'components/procedures/maps/utils/DropdownModeMap';
import LoadMapBack from 'components/procedures/maps/utils/LoadMapBack';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { MapMode } from 'types/ConstantesShape';


interface PropsActionButtonLazo {
  changeModeMap: (modo: MapMode) => void,
  modeMap: MapMode;
  load: boolean;
}


const HUD = ({ changeModeMap, modeMap, load }: PropsActionButtonLazo) => {

  const route = useRouter();
  return (<LoadMapBack load={load}>
    <div>
      <div className='fixed top-40 right-4 '>
        <DropdownModeMap changeModeMap={changeModeMap} modeMap={modeMap} ></DropdownModeMap>
      </div>
    </div>
  </LoadMapBack>)
}

export default HUD;