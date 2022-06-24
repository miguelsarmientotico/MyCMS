import React, { useState, useEffect, useRef } from 'react';
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';

import SimpleMap from 'components/MapTest/SimpleMap';
import CustomSelect from 'components/evaluations/admin/forms/CustomSelect';
import SimpleMapMarker from 'components/MapTest/SimpleMapMarker';
import MapMarker from 'components/MapTest/MapMarker';
import MapContentPolygon from 'components/MapTest/MapContentPolygon';
import MapLimit from 'components/MapTest/MapLimit';
import MapAnimation from 'components/MapTest/MapAnimation';


enum EnumMapExample {
  simple = 1,
  marker_simple = 2,
  marker = 3,
  polygon = 4,
  plant = 5,
  animation = 6
}

const options = [
  { label: "Simple", value: EnumMapExample.simple },
  { label: "Simple Marker", value: EnumMapExample.marker_simple },
  { label: "Markers", value: EnumMapExample.marker },
  { label: "Poligono", value: EnumMapExample.polygon },
  { label: "Planta Map Limite", value: EnumMapExample.plant },
  { label: "Animation", value: EnumMapExample.animation },
]

interface PropsFilterMapExample {
  value: any;
  onChange: (value: any) => void;
}
export const FilterMapExample = ({ value, onChange }: PropsFilterMapExample) => {

  const handleChange = (e: any) => {
    onChange(e.value);
  }
  return (
    <>
      <div className='w-60'>
        <CustomSelect
          label=""
          options={options}
          optionLabel={"label"}
          optionValue={"value"}
          value={value}
          onChange={handleChange}
          maxMenuHeight={400}
        ></CustomSelect>
      </div>
    </>
  )
}

const MapTest: React.FunctionComponent = () => {

  const [state, setState] = useState(EnumMapExample.simple);

  const handleChange = (value: any) => {
    setState(value);
  }


  const MapExample = () => {
    switch (state) {
      case EnumMapExample.simple:
        return <SimpleMap />
      case EnumMapExample.marker_simple:
        return <SimpleMapMarker />
      case EnumMapExample.marker:
        return <MapMarker />
      case EnumMapExample.polygon:
        return <MapContentPolygon />
      case EnumMapExample.plant:
        return <MapLimit />
        case EnumMapExample.animation:
          return <MapAnimation />
      default:
        return <>Ninguno</>
    }
  }


  return (
    <div className=''>
      <div className='absolute z-10 left-5'>
        <FilterMapExample value={state} onChange={handleChange} />
      </div>
      <MapExample />

    </div>
  )
}

(MapTest as PageWithLayoutType).layout = MainLayout;
export default MapTest;
