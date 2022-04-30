
import { CustomButtonShowLink } from 'components/elements/buttons/CustomButtonActionsBody';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import { useRouter } from 'next/router';
import { Dropdown } from 'primereact/dropdown';
import React, { useEffect, useState } from 'react';
import { MAP_MODE_CREATE, MAP_MODE_EDITION } from 'types/ConstantesShape';


interface PropsActionButtonLazo {
  changeModeMap: (modo: boolean) => void,
  modeMap: boolean;
}

const items = [
  { label: 'CREAR', value: true },
  { label: 'EDITAR', value: false },
]
const ActionsButtonAlarma = ({ changeModeMap, modeMap }: PropsActionButtonLazo) => {


  const [mode, setMode] = useState(true);
  const onCityChange = (e: any) => {
   changeModeMap(e.value);
  }

  return (<div>
    <div className="fixed top-2 left-4 z-100" >
      <CustomButtonBack></CustomButtonBack>
    </div>

    <div className='fixed  top-40 right-4 z-100 text-xs'>
      <div id="action-dropdowm-planos" className='bg-var2-pantone-inco rounded-lg shadow-navbtn hover:shadow-navbtn-focus transition duration-200 cursor-pointer'>
        <Dropdown className="w-34 p-1" value={modeMap} options={items} onChange={onCityChange} optionLabel="label" optionValue='value' placeholder="Select a City" />
      </div>
    </div>
  

  </div>

  );
}

export default ActionsButtonAlarma;