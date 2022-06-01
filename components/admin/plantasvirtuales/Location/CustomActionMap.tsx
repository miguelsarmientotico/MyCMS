import { useMap, useMapEvents } from "react-leaflet";
import { parseText, parseTextArea } from 'api/Utils/ParseTextArea';
import { MapMode, SHAPE_FILL_OPACITY, SHAPE_OPACITY } from "types/ConstantesShape";
import { useEffect } from "react";
import { ShapeAlarm } from "types/map/MapShape";
import L from "leaflet";
import { ICoordenada } from "./MapVirtualEdit";
import { CustomLoadMap } from "components/evaluations/admin/utilities/CustomSpinner";
import { CustomButtonBack } from "components/elements/buttons/CustomButtons";
interface PropsCustomActionMap {
  loadPlants: boolean;
}
export const CustomActionMap = ({ loadPlants }: PropsCustomActionMap) => {

  return (
    <>
      <CustomLoadMap load={loadPlants} />
      {loadPlants == false && <div className='absolute text-white top-5 left-20'>
        <div className='flex space-x-4 '>
          <span className=' z-1200 '>
            <CustomButtonBack />
            <span className="bg-gray-500 p-2 ml-5">Presione "Doble Click" dentro del Mapa</span>
            
          </span>
        </div>
      </div> }
      
    </>
  );
}
