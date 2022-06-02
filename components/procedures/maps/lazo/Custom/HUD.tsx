import { MenuItem } from 'primereact/menuitem';
import { SplitButton } from 'primereact/splitbutton';
import React, { useEffect, useState } from 'react';
import LoadMapBack from '../../utils/LoadMapBack';

interface PropsHUD {
  actions: MenuItem[];
  load: boolean
}
const HUD = ({ actions, load }: PropsHUD) => {

  return ( <LoadMapBack load={load}>
     <div className="fixed top-button right-5 z-100" >
      <div id="acciones-plano-button" className='rounded-lg shadow-navbtn hover:shadow-navbtn-focus transition duration-200 cursor-pointer'>
        <SplitButton label={"Acciones"} model={actions} className="p-button-sm " ></SplitButton>
      </div>
    </div>
  </LoadMapBack>)
 
}

export default HUD;