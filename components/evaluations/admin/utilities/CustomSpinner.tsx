import React, { useEffect, useState } from 'react';
import { IMG_LOADER_GIF } from 'types/Constantes';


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

export default CustomSpinner;
