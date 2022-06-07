
import { CustomButtonShowLink } from 'components/elements/buttons/CustomButtonActionsBody';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import { useRouter } from 'next/router';
import { Dropdown } from 'primereact/dropdown';
import React, { useEffect, useState } from 'react';
import { MapMode } from 'types/ConstantesShape';
import DropdownModeMap from '../../utils/DropdownModeMap';
import LoadMapBack from '../../utils/LoadMapBack';


interface PropsHUD {
  changeModeMap: (modo: MapMode) => void,
  modeMap: MapMode;
  load: boolean;
}


const HUD = ({ changeModeMap, modeMap, load }: PropsHUD) => {

  const route = useRouter();

  return (<LoadMapBack load={load}>
    <div>
      <div className='fixed top-40 right-4 '>
        <DropdownModeMap changeModeMap={changeModeMap} modeMap={modeMap} ></DropdownModeMap>
      </div>
      <div className="fixed top-button left-5 z-100" >
        <CustomButtonShowLink
          href={{ pathname: "enclavamiento/childs", query: { map: route.query.map } }}
          label="Formas Relacionadas"
        ></CustomButtonShowLink>
      </div>
    </div>
  </LoadMapBack>)

}

export default React.memo(HUD);