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

export default CustomSpinner;
