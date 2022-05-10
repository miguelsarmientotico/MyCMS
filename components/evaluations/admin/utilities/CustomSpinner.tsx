import React, { useEffect, useState } from 'react';
import { IMG_LOADER_GIF } from 'types/Constantes';
import { ProgressSpinner } from 'primereact/progressspinner';

//<-------------------------------------------------------------------------------------------------------------------------------------------------------------->
const CustomSpinner = ({ state }: any) => {


  return (
    <div id="spinner" className={state ? "show" : ""}>
      <img src={IMG_LOADER_GIF} />
    </div>
  )
}

interface PropsLoadMap {
  load: boolean;
}
export const CustomLoadMap = ({ load }: PropsLoadMap) => {
  return (
    <div id="map" className={`preloader ${load ? 'custom-z-max' : 'complete z-0'}`}></div>
  )
}

interface PropsCustomProgressSpineer {
  state?:boolean;
}
export const CustomProgressSpineer = ({state = true}:PropsCustomProgressSpineer) => {
  return state ? (<div className='text-center'>
    <ProgressSpinner style={{ width: "40px", height: "40px" }} />
    
  </div>) : null
}

export default CustomSpinner;
