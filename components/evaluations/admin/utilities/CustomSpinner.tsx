import React, { useEffect, useState } from 'react';
import { IMG_LOADER_GIF } from 'types/Constantes';
import { ProgressSpinner } from 'primereact/progressspinner';
import Image from 'next/image';


//<-------------------------------------------------------------------------------------------------------------------------------------------------------------->
const CustomSpinner = ({ state }: { state: boolean }) => {
  return (
    <CustomSpinnerV2 state={state} />
  )
}

const CustomSpinnerV1 = ({ state }: { state: boolean }) => {
  return (
    <div id="spinner" className={state ? "show" : ""}>
      <img src={IMG_LOADER_GIF} />
    </div>
  )
}

export const CustomSpinnerV2 = ({ state }: { state: boolean }) => {
  return (
    <div id="spinner2" className={`${state ? "" : "hidden"} bg-black bg-opacity-30`}
    >
      <div className='flex items-center justify-center align-center h-full ' >
        <div className="h-52 w-52 flex">
          <div className="relative w-full h-full ">
            <Image src="/icon-animated/353-animated-background-4.gif" alt="Logo" layout="fill" objectFit="contain" />
          </div>
        </div>
      </div>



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
  state?: boolean;
}
export const CustomProgressSpineer = ({ state = true }: PropsCustomProgressSpineer) => {
  return state ? (<div className='text-center'>
    <ProgressSpinner style={{ width: "40px", height: "40px" }} />

  </div>) : null
}

export default CustomSpinner;
