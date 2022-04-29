
import { CustomButtonShowLink } from 'components/elements/buttons/CustomButtonActionsBody';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { MAP_MODE_CREATE, MAP_MODE_EDITION } from 'types/ConstantesShape';


interface PropsActionButtonLazo {
  changeModeMap: (modo: boolean) => void,
  modeMap: boolean;
}
const ActionsButtonAlarma = ({ changeModeMap, modeMap }: PropsActionButtonLazo) => {

  const route = useRouter();



  return (<div>
    <div className="fixed top-2 left-4 z-100" >
      <CustomButtonBack></CustomButtonBack>
    </div>

    <div className="fixed top-1/2 right-4 z-100">
      {modeMap == MAP_MODE_CREATE &&
        <i className="pi pi-plus text-white bg-var2-pantone-inco p-2 rounded-lg shadow-navbtn hover:shadow-navbtn-focus transition duration-200 cursor-pointer"
          style={{ 'fontSize': '1.5em' }}
        onClick={()=>changeModeMap(MAP_MODE_EDITION)}/>}

      {modeMap == MAP_MODE_EDITION &&
        <i className="pi pi-pencil text-white bg-colorcardactivate1 p-2 rounded-lg shadow-navbtn hover:shadow-navbtn-focus transition duration-200 cursor-pointer"
          style={{ 'fontSize': '1.5em' }}
        onClick={()=>changeModeMap(MAP_MODE_CREATE)}/>
      }
    </div>

  </div>

  );
}

export default ActionsButtonAlarma;